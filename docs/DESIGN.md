# BFF Server Design Document

## 概要

このドキュメントは、既存のGoで実装されたgRPCユーザー管理サーバーに対するBFF（Backend for Frontend）サーバーの設計について説明します。BFFサーバーはApollo ServerとNexusを使用してGraphQL APIを提供し、内部的にgRPCクライアントとして動作します。

## アーキテクチャ概要

```
┌─────────────┐     GraphQL      ┌─────────────┐     gRPC      ┌─────────────┐
│   Frontend  │ ◄───────────────► │  BFF Server │ ◄────────────► │ gRPC Server │
│   (Client)  │                   │   (Node.js) │                │    (Go)     │
└─────────────┘                   └─────────────┘                └─────────────┘
                                         │
                                   ┌─────▼─────┐
                                   │   Apollo   │
                                   │   Server   │
                                   ├───────────┤
                                   │   Nexus    │
                                   │  (Schema)  │
                                   ├───────────┤
                                   │gRPC Client │
                                   └───────────┘
```

## 技術スタック

- **言語**: TypeScript (厳格な型チェックを有効化)
- **ランタイム**: Node.js v20.x以上（v22.x LTS推奨 - 2024年10月より Active LTS）
- **パッケージマネージャー**: npm または pnpm
- **GraphQLフレームワーク**:
  - **Apollo Server v4**: GraphQLサーバー実装
  - **Nexus**: Code-firstのTypeScript型安全GraphQLスキーマ定義
- **gRPCクライアント**:
  - **@grpc/grpc-js**: Pure JavaScript gRPCクライアント実装
  - **@grpc/proto-loader**: Protocol Buffersの動的ロード
- **TypeScript設定**:
  - **target**: ES2022以上
  - **strict**: true (厳格モード有効)
  - **esModuleInterop**: true

## ディレクトリ構成

```
sample-bff-server/
├── src/
│   ├── generated/           # Nexusによる自動生成ファイル
│   │   ├── nexus.ts        # 生成されたGraphQL型定義
│   │   └── schema.graphql  # 生成されたGraphQLスキーマ
│   │
│   ├── graphql/            # GraphQL関連
│   │   ├── schema/         # スキーマ定義
│   │   │   ├── index.ts    # スキーマのエントリーポイント
│   │   │   ├── user.ts     # Userスキーマ定義
│   │   │   └── scalars.ts  # カスタムスカラー型
│   │   │
│   │   ├── resolvers/      # リゾルバー実装
│   │   │   ├── index.ts    # リゾルバーのエクスポート
│   │   │   ├── queries/    # Queryリゾルバー
│   │   │   │   └── user.ts
│   │   │   └── mutations/  # Mutationリゾルバー
│   │   │       └── user.ts
│   │   │
│   │   └── context.ts      # GraphQLコンテキスト定義
│   │
│   ├── grpc/               # gRPC関連
│   │   ├── client.ts       # gRPCクライアント初期化
│   │   ├── services/       # gRPCサービスラッパー
│   │   │   └── user.ts     # ユーザーサービス
│   │   └── proto/          # Protocol Buffersファイル
│   │       └── user.proto  # ユーザーサービス定義
│   │
│   ├── types/              # TypeScript型定義
│   │   ├── index.ts
│   │   ├── user.ts         # ユーザー関連の型
│   │   └── grpc.ts         # gRPC関連の型
│   │
│   ├── utils/              # ユーティリティ関数
│   │   ├── errors.ts       # エラーハンドリング
│   │   ├── logger.ts       # ロギング設定
│   │   └── converter.ts    # データ変換ユーティリティ
│   │
│   ├── config/             # 設定ファイル
│   │   ├── index.ts        # 設定のエクスポート
│   │   └── env.ts          # 環境変数の管理
│   │
│   └── index.ts            # アプリケーションエントリーポイント
│
├── tests/                  # テストファイル
│   ├── unit/              # ユニットテスト
│   ├── integration/       # 統合テスト
│   └── e2e/               # E2Eテスト
│
├── scripts/               # ビルド・デプロイスクリプト
│   ├── generate.ts        # スキーマ生成スクリプト
│   └── proto-gen.sh       # Proto型定義生成
│
├── .env.example           # 環境変数サンプル
├── .gitignore
├── docker-compose.yml     # 開発環境用Docker設定
├── Dockerfile            # 本番環境用Dockerファイル
├── nexus.config.ts       # Nexus設定
├── package.json
├── tsconfig.json         # TypeScript設定
└── README.md             # プロジェクトドキュメント
```

## 実装計画

### フェーズ1: プロジェクト初期設定（1日目）

1. **プロジェクトセットアップ**
   - Node.js (v20.x以上) プロジェクトの初期化
   - TypeScript 5.x の設定（strict mode有効）
   - ESLint/Prettier設定（TypeScript対応）
   - 必要なTypeScript型定義パッケージのインストール

2. **開発環境構築**
   - Docker設定（開発用）
   - 環境変数の設定
   - ロギングシステムの実装

### フェーズ2: gRPCクライアント実装（2-3日目）

1. **Protocol Buffers設定**
   - .protoファイルの配置
   - 型定義の生成スクリプト作成
   - TypeScript型定義の生成

2. **gRPCクライアント実装**
   - クライアント接続の確立
   - エラーハンドリング
   - リトライロジック
   - コネクションプーリング

3. **サービスラッパー作成**
   - UserServiceラッパーの実装
   - CRUD操作メソッドの実装
   - データ変換処理

### フェーズ3: GraphQL実装（4-5日目）

1. **Nexusスキーマ定義**
   - User型の定義
   - Query定義（GetUser, ListUsers）
   - Mutation定義（CreateUser, UpdateUser, DeleteUser）
   - カスタムスカラー型の定義

2. **リゾルバー実装**
   - Queryリゾルバーの実装
   - Mutationリゾルバーの実装
   - エラーハンドリング
   - データマッピング

3. **Apollo Server設定**
   - サーバー初期化
   - ミドルウェア設定
   - CORS設定
   - 認証・認可（必要に応じて）

### フェーズ4: テスト実装（6日目）

1. **ユニットテスト**
   - リゾルバーのテスト
   - サービスラッパーのテスト
   - ユーティリティ関数のテスト

2. **統合テスト**
   - GraphQL APIのテスト
   - gRPC通信のテスト

3. **E2Eテスト**
   - 完全なユーザーフローのテスト

### フェーズ5: 本番準備（7日目）

1. **パフォーマンス最適化**
   - DataLoaderの実装（N+1問題対策）
   - キャッシング戦略
   - クエリ複雑度の制限

2. **セキュリティ対策**
   - Rate limiting
   - Query depth制限
   - 入力検証

3. **デプロイメント準備**
   - Dockerfile作成
   - CI/CD設定
   - 監視・ログ設定

## GraphQLスキーマ設計

```graphql
# User型定義
type User {
  id: ID!
  email: String!
  name: String!
  createdAt: DateTime!
  updatedAt: DateTime!
}

# 入力型定義
input CreateUserInput {
  email: String!
  name: String!
  password: String!
}

input UpdateUserInput {
  email: String
  name: String
  password: String
}

# Query定義
type Query {
  # 単一ユーザー取得
  user(id: ID!): User
  
  # ユーザー一覧取得
  users(
    limit: Int = 10
    offset: Int = 0
    orderBy: UserOrderBy
  ): UserConnection!
}

# Mutation定義
type Mutation {
  # ユーザー作成
  createUser(input: CreateUserInput!): User!
  
  # ユーザー更新
  updateUser(id: ID!, input: UpdateUserInput!): User!
  
  # ユーザー削除
  deleteUser(id: ID!): Boolean!
}

# ページネーション対応
type UserConnection {
  edges: [UserEdge!]!
  pageInfo: PageInfo!
  totalCount: Int!
}

type UserEdge {
  node: User!
  cursor: String!
}

type PageInfo {
  hasNextPage: Boolean!
  hasPreviousPage: Boolean!
  startCursor: String
  endCursor: String
}

enum UserOrderBy {
  CREATED_AT_ASC
  CREATED_AT_DESC
  NAME_ASC
  NAME_DESC
}
```

## 主要コンポーネントの詳細設計

### 1. gRPCクライアント管理

```typescript
// src/grpc/client.ts
import * as grpc from '@grpc/grpc-js';
import { UserServiceClient } from './generated/user_grpc_pb';

export class GrpcClientManager {
  private userClient: UserServiceClient;
  
  constructor(config: GrpcConfig) {
    const credentials = grpc.credentials.createInsecure();
    
    // 接続オプション
    const options: grpc.ClientOptions = {
      'grpc.keepalive_time_ms': 30000,
      'grpc.keepalive_timeout_ms': 10000,
      'grpc.keepalive_permit_without_calls': 1,
      'grpc.max_receive_message_length': 4 * 1024 * 1024, // 4MB
    };
    
    this.userClient = new UserServiceClient(
      `${config.host}:${config.port}`,
      credentials,
      options
    );
  }
  
  getUserService(): UserServiceClient {
    return this.userClient;
  }
}
```

### 2. エラーハンドリング戦略

```typescript
// src/utils/errors.ts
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

// gRPCエラーからGraphQLエラーへの変換
export function convertGrpcError(error: ServiceError): GraphQLError {
  const grpcStatusToGraphQL: Record<number, { code: string; message: string }> = {
    3: { code: 'BAD_REQUEST', message: 'Invalid argument' },
    5: { code: 'NOT_FOUND', message: 'Resource not found' },
    7: { code: 'FORBIDDEN', message: 'Permission denied' },
    14: { code: 'SERVICE_UNAVAILABLE', message: 'Service temporarily unavailable' },
  };
  
  const mapping = grpcStatusToGraphQL[error.code] || {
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
```

### 3. データ変換層

```typescript
// src/utils/converter.ts
import { User as GrpcUser } from '../grpc/generated/user_pb';
import { User as GraphQLUser } from '../types/user';

// gRPCレスポンスからGraphQL型への変換
export function toGraphQLUser(grpcUser: GrpcUser): GraphQLUser {
  return {
    id: grpcUser.getId(),
    email: grpcUser.getEmail(),
    name: grpcUser.getName(),
    createdAt: new Date(grpcUser.getCreatedAt()),
    updatedAt: new Date(grpcUser.getUpdatedAt()),
  };
}

// GraphQL入力からgRPCリクエストへの変換
export function toGrpcCreateUserRequest(input: CreateUserInput): CreateUserRequest {
  const request = new CreateUserRequest();
  request.setEmail(input.email);
  request.setName(input.name);
  request.setPassword(input.password);
  return request;
}
```

## 設定管理

### 環境変数

```env
# Server
NODE_ENV=development
PORT=4000

# gRPC
GRPC_HOST=localhost
GRPC_PORT=50051
GRPC_TIMEOUT=5000

# GraphQL
GRAPHQL_INTROSPECTION=true
GRAPHQL_PLAYGROUND=true

# Logging
LOG_LEVEL=debug
```

## 性能要件

- **レスポンスタイム**: 95パーセンタイルで200ms以下
- **スループット**: 1000 req/sec以上
- **可用性**: 99.9%以上
- **同時接続数**: 1000接続以上

## セキュリティ考慮事項

1. **認証・認可**
   - JWT/セッションベースの認証
   - GraphQLフィールドレベルの認可

2. **入力検証**
   - スキーマレベルでの型検証
   - ビジネスロジックレベルでの検証

3. **セキュリティヘッダー**
   - CORS設定
   - CSP設定
   - Rate limiting

4. **ログ・監視**
   - アクセスログ
   - エラーログ
   - メトリクス収集

## 開発規約

### コーディング規約

1. **命名規則**
   - ファイル名: kebab-case
   - 変数・関数: camelCase
   - 型・インターフェース: PascalCase
   - 定数: UPPER_SNAKE_CASE

2. **ファイル構成**
   - 1ファイル1責務
   - 明示的なexport/import
   - 循環参照の禁止

3. **エラーハンドリング**
   - 全ての非同期処理でエラーハンドリング
   - カスタムエラークラスの使用
   - 適切なログ出力

### Gitワークフロー

1. **ブランチ戦略**
   - main: 本番環境
   - develop: 開発環境
   - feature/*: 機能開発
   - hotfix/*: 緊急修正

2. **コミットメッセージ**
   - feat: 新機能
   - fix: バグ修正
   - refactor: リファクタリング
   - docs: ドキュメント
   - test: テスト

## 依存パッケージ

### 本番依存

```json
{
  "@apollo/server": "^4.10.0",
  "nexus": "^1.3.0",
  "graphql": "^16.8.0",
  "@grpc/grpc-js": "^1.11.0",
  "@grpc/proto-loader": "^0.7.13",
  "dotenv": "^16.4.0",
  "winston": "^3.13.0",
  "dataloader": "^2.2.0",
  "graphql-scalars": "^1.23.0"
}
```

### 開発依存

```json
{
  "@types/node": "^20.14.0",
  "typescript": "^5.5.0",
  "@typescript-eslint/eslint-plugin": "^7.16.0",
  "@typescript-eslint/parser": "^7.16.0",
  "eslint": "^8.57.0",
  "eslint-config-prettier": "^9.1.0",
  "prettier": "^3.3.0",
  "jest": "^29.7.0",
  "@types/jest": "^29.5.0",
  "ts-jest": "^29.2.0",
  "ts-node": "^10.9.0",
  "tsx": "^4.16.0",
  "nodemon": "^3.1.0",
  "@graphql-codegen/cli": "^5.0.0",
  "@graphql-codegen/typescript": "^4.0.0"
}
```

## 次のステップ

1. このドキュメントのレビューと承認
2. プロジェクトリポジトリの作成
3. 開発環境のセットアップ
4. フェーズ1の実装開始

## 参考資料

- [Apollo Server Documentation](https://www.apollographql.com/docs/apollo-server/)
- [Nexus Documentation](https://nexusjs.org/)
- [gRPC Node.js Documentation](https://grpc.io/docs/languages/node/)
- [GraphQL Best Practices](https://graphql.org/learn/best-practices/)