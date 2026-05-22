import client from '../config/redis.js';

const TTL_SECONDS = 60 * 60;

export const getCache = async (key) => {
  try {
    const data = await client.get(key);
    return data ? JSON.parse(data) : null;
  } catch (err) {
    console.error(`[Cache] GET error for key "${key}":`, err.message);
  }
};

export const setCache = async (key, value, ttl = TTL_SECONDS) => {
  try {
    await client.setEx(key, ttl, JSON.stringify(value));
  } catch (err) {
    console.error(`[Cache] SET error for key "${key}":`, err.message);
  }
};

export const deleteCache = async (...keys) => {
  try {
    if (keys.length > 0) {
      await client.del(keys);
    }
  } catch (err) {
    console.error(`[Cache] DEL error:`, err.message);
  }
};