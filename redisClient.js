const redis = require("redis");
const dotenv = require('dotenv');
dotenv.config();

const client = redis.createClient({
  url: process.env.REDIS_URI,
});

client.on("connect", () => {
  console.log("✅ Connected to Redis");
});

client.on("error", (err) => {
  console.error("❌ Redis error:", err);
});

async function connectRedis() {
  try {
    await client.connect();
  } catch (err) {
    console.error("❌ Redis connection failed:", err);
  }
}

// Call it once when this module loads
connectRedis();

module.exports = client;
