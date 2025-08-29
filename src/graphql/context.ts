import { GrpcClientManager } from '../grpc/client';
import { config } from '../config';

export interface Context {
  grpcClient: GrpcClientManager;
}

export async function createContext(): Promise<Context> {
  const grpcClient = new GrpcClientManager({
    host: config.grpc.host,
    port: config.grpc.port,
    timeout: config.grpc.timeout,
  });

  return {
    grpcClient,
  };
}