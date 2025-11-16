import { createClient } from "redis";

const redisClient = createClient(
    {
        url: process.env.REDIS_URL || "redis://localhost:6379"
    }
);

export const getKeys = async (pattern:string): Promise<string[]> => {
    const keys = await redisClient.keys(pattern);
    return keys;
}

export const getKey = async(key:string): Promise<string | null> => {
    const value = await redisClient.get(key);
    return value;
}

export const setKey = async(key:string, value:string, expireInSeconds?:number): Promise<void> => {
    if(expireInSeconds) {
        await redisClient.setEx(key, expireInSeconds, value);
    } else {
        await redisClient.set(key, value);
    }
}

redisClient.on("connect", () => console.log("Redis Client Connected"));

redisClient.on("error", (err) => console.log("Redis Client Error", err));

export default redisClient;