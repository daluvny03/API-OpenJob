import amqplib from 'amqplib';

let connection = null;
let channel = null;

export const connectRabbitMQ = async () => {
const user = encodeURIComponent(process.env.RABBITMQ_USER || '');
  const pass = encodeURIComponent(process.env.RABBITMQ_PASSWORD || '');
  const host = process.env.RABBITMQ_HOST;
  const port = process.env.RABBITMQ_PORT;

  const RABBITMQ_URL = `amqp://${user}:${pass}@${host}:${port}`;

  console.log('[RabbitMQ] Using URL (host/port only):', { host, port, user: process.env.RABBITMQ_USER });

  if (connection && channel) return channel;

  try {
    connection = await amqplib.connect(RABBITMQ_URL);
    channel = await connection.createChannel();

    console.log('[RabbitMQ] Connected successfully');

    connection.on('error', (err) => {
      console.error('[RabbitMQ] Connection error:', err.message);
      connection = null;
      channel = null;
    });

    connection.on('close', () => {
      console.warn('[RabbitMQ] Connection closed');
      connection = null;
      channel = null;
    });

    return channel;
  } catch (err) {
    console.error('[RabbitMQ] Failed to connect:', err.message);
    throw err;
  }
};

export const getChannel = () => {
  if (!channel) throw new Error('RabbitMQ channel not initialized');
  return channel;
};