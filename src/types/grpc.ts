export interface GrpcConfig {
  host: string;
  port: number;
  timeout: number;
}

export interface GrpcCallOptions {
  deadline?: Date;
  metadata?: Record<string, string>;
}