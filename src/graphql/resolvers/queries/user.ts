import { Context } from '../../context';
import { 
  User, 
  PaginationInput, 
  ListUsersFilter, 
  SearchUsersInput,
  PaginationInfo 
} from '../../../types/user';
import { convertGrpcError } from '../../../utils/errors';

export async function getUserResolver(
  id: string,
  ctx: Context
): Promise<User | null> {
  try {
    const userService = ctx.grpcClient.getUserService();
    return await userService.getUser(id);
  } catch (error: any) {
    throw convertGrpcError(error);
  }
}

export async function getUsersResolver(
  args: {
    pagination?: PaginationInput | null;
    filter?: ListUsersFilter | null;
  },
  ctx: Context
): Promise<{ users: User[]; pagination: PaginationInfo }> {
  try {
    const userService = ctx.grpcClient.getUserService();
    return await userService.listUsers({
      pagination: args.pagination || undefined,
      filter: args.filter || undefined,
    });
  } catch (error: any) {
    throw convertGrpcError(error);
  }
}

export async function searchUsersResolver(
  input: SearchUsersInput,
  ctx: Context
): Promise<{ users: User[]; pagination: PaginationInfo }> {
  try {
    const userService = ctx.grpcClient.getUserService();
    const result = await userService.searchUsers(input);
    return {
      users: result.users,
      pagination: result.pagination,
    };
  } catch (error: any) {
    throw convertGrpcError(error);
  }
}

export async function batchGetUsersResolver(
  ids: string[],
  ctx: Context
): Promise<{ users: User[]; notFound: string[] }> {
  try {
    const userService = ctx.grpcClient.getUserService();
    return await userService.batchGetUsers(ids);
  } catch (error: any) {
    throw convertGrpcError(error);
  }
}