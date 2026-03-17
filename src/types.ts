export interface DeviceInfo {
  osType: string;
  browser?: string | null;
  browserVersion?: string | null;
  appVersion: string;
  deviceId: string;
  userAgent?: string | null;
}

export type EventPayload = Record<string, unknown>;

export interface EventRequest {
  ssKey: string;
  clientTimestamp: string;
  clientIp: string;
  deviceInfo: DeviceInfo;
  payload: EventPayload;
}

// SQS로 전달받는 메시지 형태 (event-collector가 serverTimestamp를 추가해서 전송)
export interface SqsEventMessage extends EventRequest {
  serverTimestamp: string;
}
