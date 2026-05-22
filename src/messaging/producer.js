import { connectRabbitMQ } from '../config/rabbitmq.js';

export const QUEUES = {
  APPLICATION_CREATED: 'application.created',
};

export const publishApplicationCreated = async (applicationId) => {
  try {
    const channel = await connectRabbitMQ();

    await channel.assertQueue(QUEUES.APPLICATION_CREATED, {
      durable: true, 
    });

    const payload = JSON.stringify({ application_id: applicationId });

    channel.sendToQueue(
      QUEUES.APPLICATION_CREATED,
      Buffer.from(payload),
      {
        persistent: true,
        contentType: 'application/json',
      }
    );

    console.log(`[Producer] Published to ${QUEUES.APPLICATION_CREATED}:`, payload);
  } catch (err) {
    console.error('[Producer] Failed to publish message:', err.message);
  }
};