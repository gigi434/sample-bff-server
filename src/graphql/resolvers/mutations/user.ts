import { Context } from '../../context';
import { 
  User, 
  CreateUserInput, 
  UpdateUserInput, 
  AuthenticateUserInput,
  ChangePasswordInput
} from '../../../types/user';
import { convertGrpcError } from '../../../utils/errors';

export async function createUserResolver(
  input: CreateUserInput,
  ctx: Context
): Promise<User> {
  try {
    const userService = ctx.grpcClient.getUserService();
    return await userService.createUser(input);
  } catch (error: any) {
    throw convertGrpcError(error);
  }
}

export async function updateUserResolver(
  id: string,
  input: UpdateUserInput,
  ctx: Context
): Promise<User> {
  try {
    const userService = ctx.grpcClient.getUserService();
    return await userService.updateUser(id, input);
  } catch (error: any) {
    throw convertGrpcError(error);
  }
}

export async function deleteUserResolver(
  id: string,
  hardDelete: boolean,
  ctx: Context
): Promise<boolean> {
  try {
    const userService = ctx.grpcClient.getUserService();
    return await userService.deleteUser(id, hardDelete);
  } catch (error: any) {
    throw convertGrpcError(error);
  }
}

export async function authenticateUserResolver(
  input: AuthenticateUserInput,
  ctx: Context
): Promise<{
  user: User | null;
  success: boolean;
  message: string;
  token?: string;
}> {
  try {
    const userService = ctx.grpcClient.getUserService();
    return await userService.authenticateUser(input);
  } catch (error: any) {
    throw convertGrpcError(error);
  }
}

export async function changePasswordResolver(
  input: ChangePasswordInput,
  ctx: Context
): Promise<boolean> {
  try {
    const userService = ctx.grpcClient.getUserService();
    return await userService.changePassword(input);
  } catch (error: any) {
    throw convertGrpcError(error);
  }
}