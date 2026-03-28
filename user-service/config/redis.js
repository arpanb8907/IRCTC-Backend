import Redis from "ioredis";


class RedisClient {
  static instance = null;
  static isconnected = false;

  constructor() {
    throw new Error("use RedisClient.getInstance");
  }

  static getInstance() {
    if (!RedisClient?.instance) {
      RedisClient.instance = new Redis(process.env.REDIS_URL, {
        retryStrategy: (times) => {
          const delay = Math.min(times * 50, 2000);
          return delay;
        },  
        maxRetriesPerRequest: 3,
      });
    }

    return RedisClient.instance;
  }

  static setupEventListener() {
    RedisClient.instance.on("connect", () => {
      console.log("Redis connected");
    });

    RedisClient.instance.on("ready", () => {
      console.log("Redis ready");
    });

    RedisClient.instance.on("reconnecting", () => {
      console.log("Redis reconnecting");
    });

    RedisClient.instance.on("error", (err) => {
      console.error("Redis error:", err);
    });

    RedisClient.instance.on("close", () => {
      console.log("Redis connection closed");
    });
  }
}

export default RedisClient