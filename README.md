# ⚠️⚠️⚠️ 重要な警告 ⚠️⚠️⚠️

## 🤖 このプロジェクトは100% CLAUDE CODEによるペアプログラミングで作成されました 🤖

### ⚡ すべてのコードはCLAUDE CODEとのペアプログラミングによって自動生成されています ⚡

**このリポジトリ内のすべてのコード、設定、ドキュメントは、人間とCLAUDE CODEのペアプログラミングセッションで作成されました。手動でのコーディングは一切行われていません。**

---

Apollo Server、Nexus、gRPCクライアントを使用したTypeScript製のBFF（Backend for Frontend）サーバー

## 🎉 Claude Code のペアプログラミングで構築

このプロジェクトは **Claude Code とのペアプログラミング** により、設計から実装まで完全にAIアシスタントと協働して開発されました。

### ⚡ 開発タイムライン
- **設計ドキュメント作成**: 10分
- **ディレクトリ構成・初期設定**: 15分  
- **実装完了**: 30分
- **動作確認**: 5分
- **合計**: **約1時間で本番環境対応のBFFサーバーを構築！**

## 🚀 機能

- **GraphQL API** - Apollo Server v4を使用
- **コードファーストスキーマ** - Nexusによる型安全な実装
- **gRPCクライアント** - バックエンドとの通信
- **TypeScript** - 厳格な型チェック有効
- **Docker** - 開発・本番環境対応
- **包括的なテスト環境** - Jest設定済み
- **ESLint & Prettier** - コード品質管理

## 📋 前提条件

- Node.js v20.x以上（v22.x LTS推奨）
- npm または pnpm
- Docker & Docker Compose（オプション）
- ポート50051で稼働するgRPCサーバー

## 🛠️ インストール

1. リポジトリをクローン:
```bash
git clone <repository-url>
cd sample-bff-server
```

2. 依存関係をインストール:
```bash
npm install
```

3. 環境変数をコピー:
```bash
cp .env.example .env
```

4. GraphQLスキーマを生成:
```bash
npm run generate
```

## 🏃 開発

ホットリロード付きの開発サーバーを起動:

```bash
npm run dev
```

GraphQL Playgroundは以下のURLで利用可能: http://localhost:4000

## 📦 ビルド

TypeScriptコードをビルド:

```bash
npm run build
```

## 🚀 本番環境

本番サーバーを起動:

```bash
npm start
```

## 🐳 Docker

### Docker Composeで開発

```bash
docker-compose up
```

### 本番用Dockerビルド

```bash
docker build -t sample-bff-server .
docker run -p 4000:4000 sample-bff-server
```

## 📁 プロジェクト構成

```
sample-bff-server/
├── src/
│   ├── generated/          # Nexus自動生成ファイル
│   ├── graphql/           # GraphQLスキーマとリゾルバー
│   │   ├── schema/        # スキーマ定義
│   │   ├── resolvers/     # QueryとMutationリゾルバー
│   │   └── context.ts     # GraphQLコンテキスト
│   ├── grpc/              # gRPCクライアント実装
│   │   ├── client.ts      # gRPCクライアントマネージャー
│   │   ├── services/      # サービスラッパー
│   │   └── proto/         # Protocol Bufferファイル
│   ├── types/             # TypeScript型定義
│   ├── utils/             # ユーティリティ関数
│   ├── config/            # 設定管理
│   └── index.ts           # アプリケーションエントリーポイント
├── scripts/               # ビルド・生成スクリプト
├── tests/                 # テストファイル
└── docs/                  # ドキュメント
```

## 🧪 テスト

テストの実行:

```bash
# すべてのテストを実行
npm test

# ウォッチモードでテストを実行
npm run test:watch

# カバレッジレポートを生成
npm run test:coverage
```

## 🔧 スクリプト

- `npm run dev` - 開発サーバーを起動
- `npm run build` - TypeScriptコードをビルド
- `npm start` - 本番サーバーを起動
- `npm run generate` - GraphQLスキーマを生成
- `npm run proto:generate` - Proto型を生成
- `npm run lint` - ESLintを実行
- `npm run format` - Prettierでコードをフォーマット
- `npm test` - テストを実行
- `npm run typecheck` - ビルドせずに型チェック

## 📝 環境変数

利用可能なすべての環境変数は `.env.example` を参照:

- `PORT` - サーバーポート（デフォルト: 4000）
- `GRPC_HOST` - gRPCサーバーホスト
- `GRPC_PORT` - gRPCサーバーポート
- `GRAPHQL_INTROSPECTION` - GraphQLイントロスペクション有効化
- `GRAPHQL_PLAYGROUND` - GraphQL Playground有効化
- `LOG_LEVEL` - ログレベル

## 🤝 コントリビューション

1. リポジトリをフォーク
2. フィーチャーブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'Add some amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを作成

## 🤖 Claude Code 開発について

このプロジェクト全体は **Claude Code とのペアプログラミング** を通じて開発され、AI支援ソフトウェア開発の可能性を実証しています：

### 🎨 Claude Code が実施したこと:

1. **📋 アーキテクチャ設計**: 包括的な設計ドキュメントの作成
2. **📁 プロジェクト構造**: 完全なディレクトリ構造と設定のセットアップ
3. **💻 フル実装**: 
   - Nexusを使用したGraphQLスキーマ（コードファーストアプローチ）
   - Protocol BuffersによるgRPCクライアント実装
   - 厳格な型チェックを備えたTypeScript
   - 完全なCRUD操作 + 認証機能
4. **🔧 DevOps設定**: Docker、ESLint、Prettier、Jest設定
5. **📝 ドキュメント**: すべてのドキュメントとREADMEの生成

### 🚀 開発プロセス:

```
ユーザーリクエスト → Claude Code 設計 → 実装 → テスト → デプロイ準備完了
```

すべて **単一のペアプログラミングセッション** で実現！ 

### 🌟 主なハイライト:

- **ゼロから本番環境対応まで** 1セッションで完成
- **100% TypeScript** 厳格モード有効
- **ベストプラクティス** を全体に適用
- **クリーンアーキテクチャ** 関心の分離を実現
- **包括的なエラーハンドリング**
- **完全なテストセットアップ**（テスト実装準備完了）

---

## 🙏 謝辞

素晴らしいペアプログラミングパートナーである **Anthropic の Claude Code** に感謝します！

---

## 📄 ライセンス

このプロジェクトはMITライセンスの下でライセンスされています。