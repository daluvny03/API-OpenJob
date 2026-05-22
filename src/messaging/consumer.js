import 'dotenv/config';
import amqplib from 'amqplib';
import { handleApplicationCreated } from './handlers/applicationHandler.js';

const QUEUES = {
  APPLICATION_CREATED: 'application.created',
};

const RABBITMQ_URL = `amqp://${process.env.RABBITMQ_USER}:${process.env.RABBITMQ_PASSWORD}@${process.env.RABBITMQ_HOST}:${process.env.RABBITMQ_PORT}`;

const MAX_RETRIES = 3;

const startConsumer = async () => {
  let connection;
  let channel;

  try {
    connection = await amqplib.connect(RABBITMQ_URL);
    channel = await connection.createChannel();
    channel.prefetch(1);

    await channel.assertQueue(QUEUES.APPLICATION_CREATED, { durable: true });

    console.log(`[Consumer] Waiting for messages in "${QUEUES.APPLICATION_CREATED}"...`);

    channel.consume(QUEUES.APPLICATION_CREATED, async (msg) => {
      if (!msg) return;

      let retries = 0;
      const { application_id } = JSON.parse(msg.content.toString());

      console.log(`[Consumer] Received application_id: ${application_id}`);

      while (retries < MAX_RETRIES) {
        try {
          await handleApplicationCreated(application_id);
          channel.ack(msg); 
          break;
        } catch (err) {
          retries++;
          console.error(
            `[Consumer] Error processing (attempt ${retries}/${MAX_RETRIES}):`,
            err.message
          );

          if (retries >= MAX_RETRIES) {
            channel.nack(msg, false, false);
            console.error(`[Consumer] Message discarded after ${MAX_RETRIES} retries`);
          } else {
            await new Promise((r) => setTimeout(r, retries * 2000));
          }
        }
      }
    });

    connection.on('close', () => {
      console.warn('[Consumer] Connection closed, restarting in 5s...');
      setTimeout(startConsumer, 5000);
    });
  } catch (err) {
    console.error('[Consumer] Failed to start:', err.message);
    setTimeout(startConsumer, 5000); 
  }
};

startConsumer();