import { loadEnv } from './env';

const env = loadEnv();

export const config = {
  server: {
    port: env.PORT,
    env: env.NODE_ENV,
  },
  grpc: {
    host: env.GRPC_HOST,
    port: env.GRPC_PORT,
    timeout: env.GRPC_TIMEOUT,
  },
  graphql: {
    introspection: env.GRAPHQL_INTROSPECTION,
    playground: env.GRAPHQL_PLAYGROUND,
  },
  logging: {
    level: env.LOG_LEVEL,
  },
} as const;