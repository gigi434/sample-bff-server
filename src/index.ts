import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { schema } from './graphql/schema';
import { createContext } from './graphql/context';
import { config } from './config';
import { logger } from './utils/logger';

async function startServer(): Promise<void> {
  const server = new ApolloServer({
    schema,
    introspection: config.graphql.introspection,
    formatError: (err) => {
      logger.error('GraphQL Error:', err);
      return err;
    },
  });

  const { url } = await startStandaloneServer(server, {
    listen: { port: config.server.port },
    context: createContext,
  });

  logger.info(`🚀 Server ready at ${url}`);
}

startServer().catch((error) => {
  logger.error('Failed to start server:', error);
  process.exit(1);
});