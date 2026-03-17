import { MongoClient } from "mongodb";

const MONGODB_URI = process.env["MONGODB_URI"] ?? "mongodb://localhost:27017";
export const DB_NAME = process.env["DB_NAME"] ?? "event_collector";

let cachedClient: MongoClient | null = null;

export async function getMongoClient(): Promise<MongoClient> {
  if (cachedClient) return cachedClient;

  cachedClient = new MongoClient(MONGODB_URI);
  await cachedClient.connect();
  return cachedClient;
}

export async function closeMongoClient(): Promise<void> {
  if (cachedClient) {
    await cachedClient.close();
    cachedClient = null;
  }
}
