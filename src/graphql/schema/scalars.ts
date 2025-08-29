import { scalarType } from 'nexus';
import { GraphQLError } from 'graphql';

export const DateTime = scalarType({
  name: 'DateTime',
  asNexusMethod: 'dateTime',
  description: 'Date custom scalar type',
  parseValue(value: unknown): Date {
    if (typeof value === 'string' || typeof value === 'number') {
      const date = new Date(value);
      if (isNaN(date.getTime())) {
        throw new GraphQLError(`Invalid DateTime: ${value}`);
      }
      return date;
    }
    throw new GraphQLError(`Invalid DateTime: ${value}`);
  },
  serialize(value: unknown): string {
    if (value instanceof Date) {
      return value.toISOString();
    }
    throw new GraphQLError(`Invalid DateTime: ${value}`);
  },
  parseLiteral(ast): Date {
    if (ast.kind === 'StringValue') {
      const date = new Date(ast.value);
      if (isNaN(date.getTime())) {
        throw new GraphQLError(`Invalid DateTime: ${ast.value}`);
      }
      return date;
    }
    throw new GraphQLError(`Invalid DateTime: ${ast.kind}`);
  },
});

export const ID = scalarType({
  name: 'ID',
  asNexusMethod: 'id',
  description: 'ID scalar type',
  serialize: (value: unknown): string => String(value),
  parseValue: (value: unknown): string => String(value),
  parseLiteral(ast): string {
    if (ast.kind === 'StringValue' || ast.kind === 'IntValue') {
      return ast.value;
    }
    throw new GraphQLError(`Invalid ID: ${ast.kind}`);
  },
});