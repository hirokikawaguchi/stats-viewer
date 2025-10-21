# LPGA Stats Viewer

LPGA選手のスキルをレーダーチャートで可視化するWebアプリケーションです。

## 概要

このアプリケーションは、LPGA選手の統計データを6軸のレーダーチャートで表示し、年別の比較や選手の詳細分析を可能にします。

### 主要機能

- **レーダーチャート表示**: 6軸（ドライビングディスタンス、パーオン率、平均パット数、パーブレーク率、リカバリー率、フェアウェイキープ率）での選手スキル可視化
- **年別切り替え**: 2022年〜2025年のデータ切り替え
- **選手選択**: 複数選手の同時表示・比較
- **Focusモード**: 特定選手の詳細表示
- **Auto年切り替え**: 自動的な年別データ表示
- **データキャッシュ**: ローカルストレージとメモリキャッシュによる高速表示

## 技術スタック

- **フロントエンド**: Vite + TypeScript
- **チャート**: ECharts
- **統計計算**: simple-statistics
- **テスト**: Vitest (単体テスト) + Playwright (E2Eテスト)
- **開発環境**: Node.js 20.19+

## 開発環境セットアップ

### 前提条件

- Node.js 20.19+ (推奨: 22.12+)
- npm または yarn
- Git

### インストール手順

1. **リポジトリのクローン**
   ```bash
   git clone <repository-url>
   cd stats-viewer
   ```

2. **依存関係のインストール**
   ```bash
   npm install
   ```

3. **Playwrightブラウザのインストール**
   ```bash
   npx playwright install chromium
   ```

## 開発手順

### 1. 開発サーバーの起動

```bash
npm run dev
```

開発サーバーが `http://localhost:3000` で起動します。

### 2. 型チェック

```bash
npm run type-check
```

### 3. 単体テストの実行

```bash
# 全テスト実行
npm run test

# UI付きテスト実行
npm run test:ui

# カバレッジ付きテスト実行
npm run test:coverage
```

### 4. E2Eテストの実行

```bash
# E2Eテスト実行
npm run test:e2e

# UI付きE2Eテスト実行
npm run test:e2e:ui

# E2Eテストレポート表示
npm run test:e2e:report
```

### 5. 全テストの実行

```bash
npm run test:all
```

## プロジェクト構造

```
skillradar-app/
├── src/
│   ├── api/           # API関連
│   │   ├── cache.ts   # キャッシュ処理
│   │   └── lpga.ts    # LPGA API
│   ├── chart/         # チャート関連
│   │   └── radar.ts   # レーダーチャート
│   ├── core/          # コアロジック
│   │   └── scoring.ts # スコア計算
│   ├── data/          # データ
│   │   └── mercedes.ts # メルセデスランキング
│   ├── types/         # 型定義
│   │   ├── chart.ts
│   │   ├── player.ts
│   │   └── stats.ts
│   ├── ui/            # UIコンポーネント
│   │   ├── sidebar.ts
│   │   └── yearSelector.ts
│   ├── main.ts        # エントリーポイント
│   └── styles.css     # スタイル
├── tests/
│   ├── e2e/           # E2Eテスト
│   │   ├── fixtures/  # テストフィクスチャ
│   │   ├── page-objects/ # Page Object
│   │   └── *.test.ts  # テストファイル
│   └── *.test.ts      # 単体テスト
├── playwright.config.ts
├── vitest.config.ts
├── vite.config.ts
└── tsconfig.json
```

## 実行手順

### 開発環境での実行

1. **開発サーバー起動**
   ```bash
   npm run dev
   ```

2. **ブラウザでアクセス**
   - URL: `http://localhost:3000`

3. **機能確認**
   - 選手リストの表示
   - 年選択（2022-2025）
   - レーダーチャートの表示
   - 選手選択・比較

### 本番環境での実行

1. **ビルド**
   ```bash
   npm run build
   ```

2. **プレビュー**
   ```bash
   npm run preview
   ```

## テスト戦略

### 単体テスト (Vitest)

- **対象**: コアロジック（スコア計算、API処理）
- **実行**: `npm run test`
- **カバレッジ**: `npm run test:coverage`

### E2Eテスト (Playwright)

- **対象**: ユーザーインタラクション
- **実行**: `npm run test:e2e`
- **レポート**: `npm run test:e2e:report`

#### テストカテゴリ

1. **基本表示テスト**
   - ページ読み込み
   - 選手リスト表示
   - 年選択UI
   - レーダーチャート表示

2. **選手選択テスト**
   - 選手選択・解除
   - 複数選手選択
   - データなし選手の表示

3. **年切り替えテスト**
   - 年選択の動作
   - 選択状態の維持
   - コンソールログ出力

4. **Focusモードテスト**
   - Focusボタン動作
   - チャート拡大
   - 選手情報表示
   - 自動年切り替え

5. **Auto年切り替えテスト**
   - Auto機能の動作
   - 年循環表示
   - 停止機能

## API仕様

### LPGA API

- **エンドポイント**: `https://open-api.lpga.or.jp/OWS/members/{person-id}/stats/{year}.json`
- **認証**: 不要
- **レスポンス形式**: JSON
- **エラーハンドリング**: 403エラー（データなし）の適切な処理

### データ構造

```typescript
interface PlayerRawStats {
  distance: number      // ドライビングディスタンス
  gir: number          // パーオン率
  putts: number        // 平均パット数
  birdieBreak: number  // パーブレーク率
  scramble: number     // リカバリー率
  fairway: number      // フェアウェイキープ率
}
```

## キャッシュ戦略

### ローカルストレージ
- **キー形式**: `lpga_stats_{personId}_{year}`
- **用途**: データの永続化
- **有効期限**: なし（手動クリア）

### メモリキャッシュ
- **用途**: 高速アクセス
- **初期化**: アプリケーション起動時
- **対象**: 全年度データ

## トラブルシューティング

### よくある問題

1. **Node.jsバージョンエラー**
   ```bash
   # Node.js 20.19+ にアップグレード
   nvm install 22.12.0
   nvm use 22.12.0
   ```

2. **E2Eテストが失敗する**
   ```bash
   # Playwrightブラウザの再インストール
   npx playwright install chromium
   ```

3. **型エラーが発生する**
   ```bash
   # 型チェック実行
   npm run type-check
   ```

### デバッグ方法

1. **開発者ツール**
   - ブラウザのDevToolsでコンソールログを確認
   - Network タブでAPI呼び出しを確認

2. **テストデバッグ**
   ```bash
   # 特定のテストのみ実行
   npm run test:e2e -- --grep "基本表示テスト"
   
   # ヘッドフルモードで実行
   npm run test:e2e -- --headed
   ```

## 貢献ガイドライン

### 開発フロー

1. **ブランチ作成**
   ```bash
   git checkout -b feature/new-feature
   ```

2. **開発・テスト**
   ```bash
   npm run dev
   npm run test
   npm run test:e2e
   ```

3. **コミット**
   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```

4. **プッシュ・プルリクエスト**
   ```bash
   git push origin feature/new-feature
   ```

### コーディング規約

- **TypeScript**: 厳密な型チェック
- **テスト**: 新機能には必ずテストを追加
- **コミット**: Conventional Commits形式
- **ESLint**: コード品質の維持

## ライセンス

MIT License

## 連絡先

- プロジェクト: LPGA Skills Radar App
- バージョン: 0.0.0
- 開発環境: Vite + TypeScript + Playwright
