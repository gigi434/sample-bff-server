import * as grpc from '@grpc/grpc-js';
import { GrpcConfig } from '../types/grpc';
import { UserService } from './services/user';

export class GrpcClientManager {
  private userService: UserService;
  
  constructor(config: GrpcConfig) {
    // Initialize user service with config
    this.userService = new UserService(config);
  }
  
  getUserService(): UserService {
    return this.userService;
  }
  
  async close(): Promise<void> {
    // Clean up connections if needed
    await this.userService.close();
  }
}