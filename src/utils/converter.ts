import { User, UserStatus } from '../types/user';

// Helper to convert timestamp
export function convertTimestamp(timestamp: any): Date {
  if (typeof timestamp === 'string') {
    return new Date(timestamp);
  }
  if (typeof timestamp === 'number') {
    return new Date(timestamp);
  }
  if (timestamp && typeof timestamp === 'object' && 'seconds' in timestamp) {
    return new Date(timestamp.seconds * 1000);
  }
  return new Date(timestamp);
}

// Convert gRPC UserStatus to GraphQL UserStatus
export function convertUserStatus(status: string | number): UserStatus {
  const statusMap: Record<string | number, UserStatus> = {
    'USER_STATUS_UNSPECIFIED': UserStatus.UNSPECIFIED,
    'USER_STATUS_ACTIVE': UserStatus.ACTIVE,
    'USER_STATUS_INACTIVE': UserStatus.INACTIVE,
    'USER_STATUS_SUSPENDED': UserStatus.SUSPENDED,
    0: UserStatus.UNSPECIFIED,
    1: UserStatus.ACTIVE,
    2: UserStatus.INACTIVE,
    3: UserStatus.SUSPENDED,
  };
  
  return statusMap[status] || UserStatus.UNSPECIFIED;
}

// Convert gRPC User to GraphQL User
export function toGraphQLUser(grpcUser: any): User {
  return {
    id: grpcUser.id,
    email: grpcUser.email,
    username: grpcUser.username,
    firstName: grpcUser.firstName || grpcUser.first_name,
    lastName: grpcUser.lastName || grpcUser.last_name,
    fullName: grpcUser.fullName || grpcUser.full_name || `${grpcUser.firstName || grpcUser.first_name} ${grpcUser.lastName || grpcUser.last_name}`.trim(),
    isActive: grpcUser.isActive !== undefined ? grpcUser.isActive : grpcUser.is_active,
    isAdmin: grpcUser.isAdmin !== undefined ? grpcUser.isAdmin : grpcUser.is_admin,
    status: convertUserStatus(grpcUser.status),
    createdAt: convertTimestamp(grpcUser.createdAt || grpcUser.created_at),
    updatedAt: convertTimestamp(grpcUser.updatedAt || grpcUser.updated_at),
    deletedAt: grpcUser.deletedAt || grpcUser.deleted_at ? convertTimestamp(grpcUser.deletedAt || grpcUser.deleted_at) : undefined,
  };
}

// Convert GraphQL input to gRPC format
export function toGrpcCreateUserInput(input: any): any {
  return {
    email: input.email,
    username: input.username,
    password: input.password,
    first_name: input.firstName,
    last_name: input.lastName,
    is_active: input.isActive !== undefined ? input.isActive : true,
    is_admin: input.isAdmin !== undefined ? input.isAdmin : false,
  };
}

export function toGrpcUpdateUserInput(input: any): any {
  const grpcInput: any = {};
  
  if (input.email !== undefined) grpcInput.email = input.email;
  if (input.username !== undefined) grpcInput.username = input.username;
  if (input.firstName !== undefined) grpcInput.first_name = input.firstName;
  if (input.lastName !== undefined) grpcInput.last_name = input.lastName;
  if (input.isActive !== undefined) grpcInput.is_active = input.isActive;
  if (input.isAdmin !== undefined) grpcInput.is_admin = input.isAdmin;
  
  return grpcInput;
}