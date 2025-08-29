export default {
  // Nexus configuration
  shouldGenerateArtifacts: process.env.NODE_ENV === 'development',
  outputs: {
    typegen: 'src/generated/nexus.ts',
    schema: 'src/generated/schema.graphql',
  },
  contextType: {
    module: 'src/graphql/context.ts',
    export: 'Context',
  },
};