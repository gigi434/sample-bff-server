import { makeSchema } from 'nexus';
import { join } from 'path';
import * as types from './user';
import * as scalars from './scalars';

export const schema = makeSchema({
  types: [types, scalars],
  outputs: {
    typegen: join(__dirname, '../../generated/nexus.ts'),
    schema: join(__dirname, '../../generated/schema.graphql'),
  },
  contextType: {
    module: join(__dirname, '../context.ts'),
    export: 'Context',
  },
  sourceTypes: {
    modules: [
      {
        module: join(__dirname, '../../types/user.ts'),
        alias: 'user',
      },
    ],
  },
});