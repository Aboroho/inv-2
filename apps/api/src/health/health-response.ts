export interface HealthStatus {
  status: 'ok';
  service: 'business-api';
  timestamp: string;
}

export function createHealthStatus(now: Date = new Date()): HealthStatus {
  return { status: 'ok', service: 'business-api', timestamp: now.toISOString() };
}
