import { GraphQLError } from 'graphql';
import { ServiceError } from '@grpc/grpc-js';

export class BFFError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly statusCode: number,
    public readonly originalError?: Error
  ) {
    super(message);
    this.name = 'BFFError';
  }
}

export function convertGrpcError(error: ServiceError): GraphQLError {
  const grpcStatusToGraphQL: Record<number, { code: string; message: string }> = {
    3: { code: 'BAD_REQUEST', message: 'Invalid argument' },
    5: { code: 'NOT_FOUND', message: 'Resource not found' },
    7: { code: 'FORBIDDEN', message: 'Permission denied' },
    14: { code: 'SERVICE_UNAVAILABLE', message: 'Service temporarily unavailable' },
  };
  
  const mapping = grpcStatusToGraphQL[error.code || 0] || {
    code: 'INTERNAL_ERROR',
    message: 'An unexpected error occurred'
  };
  
  return new GraphQLError(mapping.message, {
    extensions: {
      code: mapping.code,
      originalError: error.message
    }
  });
}