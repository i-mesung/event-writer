import type { Collection, WithId } from "mongodb";
import { getMongoClient, DB_NAME } from "./mongoClient";
import type { SqsEventMessage } from "../types";

const COLLECTION = "events";

async function getCollection(): Promise<Collection<SqsEventMessage>> {
  const client = await getMongoClient();
  return client.db(DB_NAME).collection<SqsEventMessage>(COLLECTION);
}

export async function saveEvents(events: SqsEventMessage[]): Promise<void> {
  if (events.length === 0) return;
  const collection = await getCollection();
  await collection.insertMany(events);
}

export async function listEvents(
  limit = 50
): Promise<WithId<SqsEventMessage>[]> {
  const collection = await getCollection();
  return collection
    .find({})
    .sort({ serverTimestamp: -1 })
    .limit(limit)
    .toArray();
}

export async function countEvents(): Promise<number> {
  const collection = await getCollection();
  return collection.countDocuments();
}
