import type { SQSEvent } from "aws-lambda";
import { saveEvents } from "./db/eventRepository";
import type { SqsEventMessage } from "./types";

/**
 * Event Writer Lambda (SQS Consumer)
 *
 * [흐름]
 *   SQS → Lambda (배치 트리거) → MongoDB event_collector.events 저장
 *
 * [Lambda 권장 설정]
 *   BatchSize: 10
 *   MaximumBatchingWindowInSeconds: 5
 *
 * [환경변수]
 *   MONGODB_URI  MongoDB 연결 문자열 (기본: mongodb://localhost:27017)
 *   DB_NAME      DB 이름 (기본: event_collector)
 */
export const handler = async (event: SQSEvent): Promise<void> => {
  const messages: SqsEventMessage[] = event.Records.map((record) =>
    JSON.parse(record.body) as SqsEventMessage
  );

  await saveEvents(messages);

  console.log(`[event-writer] Saved ${messages.length} events to MongoDB`);
};
