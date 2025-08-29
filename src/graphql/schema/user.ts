import { objectType, inputObjectType, arg, nonNull, list, queryField, mutationField, enumType } from 'nexus';

export const UserStatus = enumType({
  name: 'UserStatus',
  members: ['UNSPECIFIED', 'ACTIVE', 'INACTIVE', 'SUSPENDED'],
});

export const User = objectType({
  name: 'User',
  definition(t) {
    t.nonNull.id('id');
    t.nonNull.string('email');
    t.nonNull.string('username');
    t.nonNull.string('firstName');
    t.nonNull.string('lastName');
    t.nonNull.string('fullName');
    t.nonNull.boolean('isActive');
    t.nonNull.boolean('isAdmin');
    t.nonNull.field('status', { type: UserStatus });
    t.nonNull.field('createdAt', { type: 'DateTime' });
    t.nonNull.field('updatedAt', { type: 'DateTime' });
    t.field('deletedAt', { type: 'DateTime' });
  },
});

export const CreateUserInput = inputObjectType({
  name: 'CreateUserInput',
  definition(t) {
    t.nonNull.string('email');
    t.nonNull.string('username');
    t.nonNull.string('password');
    t.nonNull.string('firstName');
    t.nonNull.string('lastName');
    t.boolean('isActive');
    t.boolean('isAdmin');
  },
});

export const UpdateUserInput = inputObjectType({
  name: 'UpdateUserInput',
  definition(t) {
    t.string('email');
    t.string('username');
    t.string('firstName');
    t.string('lastName');
    t.boolean('isActive');
    t.boolean('isAdmin');
  },
});

export const AuthenticateUserInput = inputObjectType({
  name: 'AuthenticateUserInput',
  definition(t) {
    t.nonNull.string('identifier');
    t.nonNull.string('password');
  },
});

export const ChangePasswordInput = inputObjectType({
  name: 'ChangePasswordInput',
  definition(t) {
    t.nonNull.string('userId');
    t.nonNull.string('oldPassword');
    t.nonNull.string('newPassword');
  },
});

export const ListUsersFilter = inputObjectType({
  name: 'ListUsersFilter',
  definition(t) {
    t.string('email');
    t.string('username');
    t.boolean('isActive');
    t.boolean('isAdmin');
    t.field('status', { type: UserStatus });
  },
});

export const PaginationInput = inputObjectType({
  name: 'PaginationInput',
  definition(t) {
    t.int('page');
    t.int('pageSize');
    t.string('sortBy');
    t.string('sortOrder');
  },
});

export const SearchUsersInput = inputObjectType({
  name: 'SearchUsersInput',
  definition(t) {
    t.nonNull.string('query');
    t.field('filter', { type: ListUsersFilter });
    t.field('pagination', { type: PaginationInput });
  },
});

export const UserOrderBy = enumType({
  name: 'UserOrderBy',
  members: ['CREATED_AT_ASC', 'CREATED_AT_DESC', 'NAME_ASC', 'NAME_DESC'],
});

export const PageInfo = objectType({
  name: 'PageInfo',
  definition(t) {
    t.nonNull.boolean('hasNextPage');
    t.nonNull.boolean('hasPreviousPage');
    t.string('startCursor');
    t.string('endCursor');
  },
});

export const UserEdge = objectType({
  name: 'UserEdge',
  definition(t) {
    t.nonNull.field('node', { type: User });
    t.nonNull.string('cursor');
  },
});

export const UserConnection = objectType({
  name: 'UserConnection',
  definition(t) {
    t.nonNull.list.nonNull.field('edges', { type: UserEdge });
    t.nonNull.field('pageInfo', { type: PageInfo });
    t.nonNull.int('totalCount');
  },
});

export const PaginationInfo = objectType({
  name: 'PaginationInfo',
  definition(t) {
    t.nonNull.int('page');
    t.nonNull.int('pageSize');
    t.nonNull.int('totalItems');
    t.nonNull.int('totalPages');
    t.nonNull.boolean('hasNext');
    t.nonNull.boolean('hasPrevious');
  },
});

export const UsersResponse = objectType({
  name: 'UsersResponse',
  definition(t) {
    t.nonNull.list.nonNull.field('users', { type: User });
    t.nonNull.field('pagination', { type: PaginationInfo });
  },
});

export const AuthenticationResponse = objectType({
  name: 'AuthenticationResponse',
  definition(t) {
    t.field('user', { type: User });
    t.nonNull.boolean('success');
    t.nonNull.string('message');
    t.string('token');
  },
});

export const BatchUsersResponse = objectType({
  name: 'BatchUsersResponse',
  definition(t) {
    t.nonNull.list.nonNull.field('users', { type: User });
    t.nonNull.list.nonNull.string('notFound');
  },
});

// Queries
export const userQuery = queryField('user', {
  type: User,
  args: {
    id: nonNull(arg({ type: 'ID' })),
  },
  resolve: async (_parent, args, ctx) => {
    const { getUserResolver } = await import('../resolvers/queries/user');
    return getUserResolver(args.id, ctx);
  },
});

export const usersQuery = queryField('users', {
  type: nonNull(UsersResponse),
  args: {
    pagination: arg({ type: PaginationInput }),
    filter: arg({ type: ListUsersFilter }),
  },
  resolve: async (_parent, args, ctx) => {
    const { getUsersResolver } = await import('../resolvers/queries/user');
    return getUsersResolver(args, ctx);
  },
});

export const searchUsersQuery = queryField('searchUsers', {
  type: nonNull(UsersResponse),
  args: {
    input: nonNull(arg({ type: SearchUsersInput })),
  },
  resolve: async (_parent, args, ctx) => {
    const { searchUsersResolver } = await import('../resolvers/queries/user');
    return searchUsersResolver(args.input, ctx);
  },
});

export const batchGetUsersQuery = queryField('batchGetUsers', {
  type: nonNull(BatchUsersResponse),
  args: {
    ids: nonNull(list(nonNull('ID'))),
  },
  resolve: async (_parent, args, ctx) => {
    const { batchGetUsersResolver } = await import('../resolvers/queries/user');
    return batchGetUsersResolver(args.ids, ctx);
  },
});

export const createUserMutation = mutationField('createUser', {
  type: nonNull(User),
  args: {
    input: nonNull(arg({ type: CreateUserInput })),
  },
  resolve: async (_parent, args, ctx) => {
    const { createUserResolver } = await import('../resolvers/mutations/user');
    return createUserResolver(args.input, ctx);
  },
});

export const updateUserMutation = mutationField('updateUser', {
  type: nonNull(User),
  args: {
    id: nonNull(arg({ type: 'ID' })),
    input: nonNull(arg({ type: UpdateUserInput })),
  },
  resolve: async (_parent, args, ctx) => {
    const { updateUserResolver } = await import('../resolvers/mutations/user');
    return updateUserResolver(args.id, args.input, ctx);
  },
});

export const deleteUserMutation = mutationField('deleteUser', {
  type: nonNull('Boolean'),
  args: {
    id: nonNull(arg({ type: 'ID' })),
    hardDelete: arg({ type: 'Boolean', default: false }),
  },
  resolve: async (_parent, args, ctx) => {
    const { deleteUserResolver } = await import('../resolvers/mutations/user');
    return deleteUserResolver(args.id, args.hardDelete || false, ctx);
  },
});

export const authenticateUserMutation = mutationField('authenticateUser', {
  type: nonNull(AuthenticationResponse),
  args: {
    input: nonNull(arg({ type: AuthenticateUserInput })),
  },
  resolve: async (_parent, args, ctx) => {
    const { authenticateUserResolver } = await import('../resolvers/mutations/user');
    return authenticateUserResolver(args.input, ctx);
  },
});

export const changePasswordMutation = mutationField('changePassword', {
  type: nonNull('Boolean'),
  args: {
    input: nonNull(arg({ type: ChangePasswordInput })),
  },
  resolve: async (_parent, args, ctx) => {
    const { changePasswordResolver } = await import('../resolvers/mutations/user');
    return changePasswordResolver(args.input, ctx);
  },
});