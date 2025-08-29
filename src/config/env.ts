import dotenv from 'dotenv';

dotenv.config();

export interface EnvConfig {
  NODE_ENV: 'development' | 'production' | 'test';
  PORT: number;
  GRPC_HOST: string;
  GRPC_PORT: number;
  GRPC_TIMEOUT: number;
  GRAPHQL_INTROSPECTION: boolean;
  GRAPHQL_PLAYGROUND: boolean;
  LOG_LEVEL: 'error' | 'warn' | 'info' | 'debug';
}

export function loadEnv(): EnvConfig {
  return {
    NODE_ENV: (process.env.NODE_ENV as EnvConfig['NODE_ENV']) || 'development',
    PORT: parseInt(process.env.PORT || '4000', 10),
    GRPC_HOST: process.env.GRPC_HOST || 'localhost',
    GRPC_PORT: parseInt(process.env.GRPC_PORT || '50051', 10),
    GRPC_TIMEOUT: parseInt(process.env.GRPC_TIMEOUT || '5000', 10),
    GRAPHQL_INTROSPECTION: process.env.GRAPHQL_INTROSPECTION === 'true',
    GRAPHQL_PLAYGROUND: process.env.GRAPHQL_PLAYGROUND === 'true',
    LOG_LEVEL: (process.env.LOG_LEVEL as EnvConfig['LOG_LEVEL']) || 'info',
  };
}