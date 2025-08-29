#!/usr/bin/env ts-node

import { schema } from '../src/graphql/schema';
import { logger } from '../src/utils/logger';

async function generateSchema() {
  try {
    logger.info('Generating GraphQL schema and types...');
    
    // Nexus will automatically generate files when schema is imported
    // due to the makeSchema configuration
    
    logger.info('Schema generation completed successfully');
    logger.info('Generated files:');
    logger.info('  - src/generated/nexus.ts');
    logger.info('  - src/generated/schema.graphql');
  } catch (error) {
    logger.error('Failed to generate schema:', error);
    process.exit(1);
  }
}

generateSchema().catch((error) => {
  console.error('Unexpected error:', error);
  process.exit(1);
});