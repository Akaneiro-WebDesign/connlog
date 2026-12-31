# ConnLog
ConnLogは、connpassのイベント参加履歴を記録し、タグやメモを付けて学習履歴として可視化するアプリです。

参加した勉強会や技術イベントを単なる履歴として残すだけでなく、自分がどの分野に関心を持ち、どのように学習を積み重ねてきたかを振り返れるようにすることを目的としています。

## 主な機能
* connpassイベントの検索

  * イベントID / URL検索
  * connpassユーザー名による参加イベント検索
* イベント登録

  * connpass APIから取得したイベント情報を保存
  * タグ・メモを付けて登録
* イベント履歴管理

  * 登録済みイベントの一覧表示
  * タグ・メモの編集
  * イベント削除
* ダッシュボード

  * タグ別の参加傾向をグラフ表示
  * 週ごとのイベント参加数を可視化
* スキル分析

  * 登録イベントに付与したタグをもとに学習傾向を表示
* 認証

  * Supabase Authによるメールアドレス・パスワードログイン
  * Supabase招待メール経由の初回パスワード設定
  * MVP公開時はSupabase招待制で運用し、環境変数で新規登録フォームの表示を切り替え
* アカウント設定

  * 表示名・自己紹介の編集
  * パスワード変更
  * アカウント削除
* データ保護

  * Supabase RLSによるユーザーごとのデータ分離

## 使用技術

| 項目      | 技術                      |
| ------- | ----------------------- |
| フレームワーク | Next.js 15 / App Router |
| 言語      | TypeScript              |
| UI      | React / Tailwind CSS    |
| 認証      | Supabase Auth           |
| データベース  | Supabase PostgreSQL     |
| グラフ表示   | Recharts                |
| 日付処理    | dayjs                   |
| アイコン    | lucide-react            |
| 外部API   | connpass API v2         |
| デプロイ    | Vercel                  |

アプリの構成と処理の流れは、[ConnLogシステム全体像](docs/architecture/connlog-system-overview.md)にまとめています。

## 主な画面
| パス           | 内容                |
| ------------ | ----------------- |
| `/login`     | ログイン              |
| `/signup`    | 新規登録 / 招待制案内      |
| `/set-password` | 招待ユーザーのパスワード設定 |
| `/search`    | connpassイベント検索・登録 |
| `/events`    | 登録済みイベント一覧        |
| `/dashboard` | 学習履歴のダッシュボード      |
| `/skills`    | スキル分析             |
| `/profile`   | アカウント設定           |

## 公開・利用について

現在は、MVPとして予定していた主要機能の実装、主要なセキュリティ確認、独立一次静的監査、Production環境での招待前最終QAを完了しています。

認証・RLS・API・service role key・アカウント削除などについて、コード確認と複数のテストアカウントを使用した実地確認を行いました。独立一次静的監査でも、提供ファイルの範囲でCritical・High相当の問題は確認されませんでした。

最終QAの結果、少人数のテストユーザーへの段階的な招待へ進めると判断しました。現在は、初回招待とフィードバック受付の準備を進めています。

招待方法とフィードバックの受け付け方は、[少人数テストユーザー招待・フィードバック運用手順](docs/operations/test-user-invitation-guide.md)に記録しています。

MVP公開時は、少人数のテスト利用を想定したSupabase招待制で運用します。

新規登録フォーム自体はSupabase Authで実装済みですが、MVP公開時は一般新規登録を開放せず、招待されたユーザーのみが利用できる形にしています。

`NEXT_PUBLIC_SIGNUP_MODE=public` を設定すると新規登録フォームを表示できます。未設定、または `invite` の場合は招待制案内を表示します。

一般公開を行う場合は、ユーザーデータを扱うアプリとして以下の対応をさらに整備する予定です。

* 問い合わせ先の設置
* ユーザーデータ削除方針の明確化
* 認証・権限設定の継続的な確認
* 環境変数・秘密情報管理の継続的な確認
* テストユーザーからのフィードバックをもとにした改善

## ローカル開発

このリポジトリは、ConnLogのアプリケーション実装を確認するためのものです。

ローカル環境で動作させる場合は、各自でSupabaseプロジェクトとconnpass APIキーを用意し、必要な環境変数を設定してください。

### Supabaseの準備

ローカル開発では、開発用のSupabaseプロジェクトを用意し、
以下の設定とデータベース構成を準備する必要があります。

- Supabase Authの認証・招待設定
- `public.users`、`public.events`、`public.tags`、`public.notes` テーブル
- ユーザーごとのデータアクセスを制御するRLS Policy
- 認証ユーザー作成時のプロフィール初期化処理

データベースの構成については、[ConnLogシステム全体像](docs/architecture/connlog-system-overview.md)を参照してください。

既存DBに対する制約・RLS Policy・DB関数の変更用SQLは、[docs/db/](docs/db/) に記録しています。

これらのSQLは既存のテーブルと設定を前提としているため、新規Supabaseプロジェクトの初期構築には別途スキーマの準備が必要です。

### アプリケーションの起動

Node.jsは22系を使用します。以下は、Node.jsのバージョン管理ツール
nvmがインストールされている環境での手順です。
`.nvmrc`を使ってNode.jsを切り替えます。

```bash
git clone https://github.com/Akaneiro-WebDesign/connlog.git
cd connlog
nvm install
nvm use
npm ci
```

`npm ci` は、`package-lock.json` に記録されたバージョンで依存パッケージをインストールするため、開発者間で同じバージョンを使えます。

`package.json` と同じ階層に `.env.local` を作成し、以下の環境変数を設定します。

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_SIGNUP_MODE=invite
SUPABASE_SERVICE_ROLE_KEY=
CONNPASS_API_KEY=
```

`.env.local` を作成したら、次のコマンドで Git の除外ルールを確認できます。`.gitignore` の `.env*` ルールが表示されれば、`.env.local` は除外対象です。

```bash
git check-ignore -v -- .env.local
```

開発サーバーを起動します。

```bash
npm run dev
```

ブラウザで、起動時にターミナルの「Local」に表示されたURLへアクセスします。通常は以下のURLです。

```txt
http://localhost:3000
```

開発サーバーを停止するには、起動したターミナルで Ctrl+C を押します。

## 環境変数

| 変数名 | 用途 |
| ------------------------------- | -------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL` | SupabaseプロジェクトURL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase公開anon key |
| `NEXT_PUBLIC_SIGNUP_MODE` | `/signup` の表示モード。`invite` で招待制案内、`public` で新規登録フォームを表示 |
| `SUPABASE_SERVICE_ROLE_KEY` | サーバー側APIで使用するSupabase service role key |
| `CONNPASS_API_KEY` | connpass API v2のAPIキー |

`SUPABASE_SERVICE_ROLE_KEY` と `CONNPASS_API_KEY` はサーバー側で使用する値です。
公開リポジトリに含めないでください。

`NEXT_PUBLIC_SIGNUP_MODE` は公開されても問題ない表示切り替え用の値です。MVP公開時は `invite` を推奨します。

## 開発コマンド

| コマンド | 内容 |
| --------------- | ----------- |
| `npm run dev` | 開発サーバーを起動 |
| `npm run build` | 本番ビルドを実行 |
| `npm run start` | ビルド済みアプリを起動 |
| `npm run lint` | lintを実行 |
| `npm test` | 自動テストを実行 |

本番用にビルドしたアプリをローカルで確認する場合は、ビルドが成功した後に起動します。

```bash
npm run build && npm run start
```

### 自動テスト

Node.js標準のテスト機能（`node:test`、`node:assert/strict`）を使用しています。

```bash
npm test
```

テストコードは `tests/` ディレクトリで管理しています。

現在は、URLの安全性を検証する `getSafeHttpUrl` の単体テストを実装しています。

- HTTP・HTTPSのURLの許可
- URLの前後の空白除去
- 許可されていないURLスキームの拒否
- 不正なURLや空の入力値の拒否

テスト実行時に `MODULE_TYPELESS_PACKAGE_JSON` の警告が表示される場合があります。
これはモジュール形式の判定に関する警告であり、テストの失敗を示すものではありません。

## 開発ステータス

MVPとして予定していた主要機能の実装、主要なセキュリティ確認、独立一次静的監査、Production環境での招待前最終QAを完了しています。

[招待前最終QA記録](docs/review/mvp-final-pre-invite-qa.md)で段階的な招待へ進めると判断し、現在は初回のテストユーザー招待とフィードバック受付の準備を進めています。

これまでに、以下のセキュリティ確認と対応を完了しています。

* `events`・`tags`の所有者カラムの整合性をDB制約で保証
* `events`・`tags`のRLSを`user_id`基準へ統一し、2つのテストアカウントで越権操作が拒否されることを確認
* `notes`・`users`でRLSが有効であることを確認
* `notes`・`users`について、他ユーザーのデータに対する閲覧・更新・削除・作成・所有者変更が拒否されることを実地テストで確認
* アカウント削除APIについて、本人確認、service role keyの利用範囲、削除順序、途中失敗時の影響を確認
* 未使用の`user-signup` Supabase Edge Functionをローカル・本番環境から削除
* Production環境でOWASP ZAP Baseline Scanを再実行し、High相当の問題がないことと、残警告の対応方針を確認

詳しい調査結果は、以下に記録しています。

* [`アカウント削除API 安全性調査`](docs/review/account-delete-api-security-review.md)
* [`notes・users RLS安全性調査`](docs/review/notes-users-rls-security-review.md)
* [`OWASP ZAP Baseline Scan 安全性調査`](docs/review/owasp-zap-baseline-security-review.md)

### 実装済み

* メールアドレス・パスワードログイン
* Supabase招待制に向けた新規登録表示切り替え
* 招待メール経由の初回パスワード設定
* connpassイベント検索
* イベント登録
* タグ・メモ保存
* イベント履歴一覧
* タグ・メモ編集
* イベント削除
* ダッシュボード表示
* スキル分析表示
* プロフィール表示・編集
* パスワード変更
* アカウント削除
* Supabase RLSによるユーザーごとのデータ分離
* loading / empty / error状態の整理

### テストユーザー招待前の確認状況

* [x] Codexによる認証・RLS・API・service role keyまわりの確認
* [x] Codexの確認で見つかった明確な問題への対応
* [x] 2つのテストアカウントを使用したユーザー間データ分離の確認
* [x] 監査用コピーに典型的な秘密情報形式が含まれていないことを確認
* [x] 依存パッケージの既知脆弱性を最終確認
* [x] リポジトリ外のSupabase・Vercel設定を最終確認
* [x] 独立監査用の中立なテスト仕様書を作成
* [x] Claude Codeへ渡す入力範囲と除外方針を確定
* [x] Claude Code用の静的監査依頼文を作成
* [x] 秘密情報や既存監査結果を除外した監査用コピーを作成
* [x] Claude Codeによる独立一次セキュリティ監査を実施
* [x] Claude Codeの報告と既存の確認結果を照合
* [x] 判断が一致しない箇所や未解決点がないことを確認し、現時点では外部エンジニアへの相談は不要と判断
* [x] Production環境で招待前最終QAを実施し、段階的な招待へ進めると判断
* [x] 招待方法とフィードバックの受け付け方を文書化
* [ ] 初回のテストユーザーを招待

## 今後の改善候補

* パスワードリセット機能
* メールアドレス変更機能
* データ削除依頼への対応フロー整備
* エラーハンドリングの追加改善
* UIの細部調整
* ボタン・モーダル・Toastなどの共通コンポーネント化
* スマホ表示の追加改善
* テストの追加
* プロフィール情報やイベント分析機能の拡張
* RLS PolicyやDBカラム名の整理
