# 定期配送マッチングシステム — システム定義書

> Version 1.0 | 2026-04-08

---

## 目次

1. [データベース設計](#1-データベース設計)
   - 1.1 テーブル一覧
   - 1.2 リレーション定義（ER図）
   - 1.3 テーブル詳細定義
2. [画面一覧](#2-画面一覧)
   - 2.1 ドライバーアプリ（iOS / Android）
   - 2.2 荷主アプリ（Web / モバイル）
   - 2.3 管理画面（Web）
3. [画面遷移概要](#3-画面遷移概要)
   - 3.1 ドライバーアプリの主要フロー
   - 3.2 荷主アプリの主要フロー
   - 3.3 共通画面

---

## 1. データベース設計

本システムのデータベースはPostgreSQL + PostGISで構成します。定期配送マッチングの業務ドメインに基づき、以下の9テーブルで設計しています。

### 1.1 テーブル一覧

| No. | テーブル名 | 概要 | 主な用途 |
|-----|-----------|------|---------|
| 1 | `users` | ユーザー（荷主・ドライバー・管理者） | 認証・プロフィール基盤 |
| 2 | `driver_profiles` | ドライバー詳細プロフィール | 免許・車両・稼働条件 |
| 3 | `jobs` | 配送案件（定期配送） | ルート・スケジュール・報酬 |
| 4 | `matches` | マッチング | 案件 ↔ ドライバーの紐付け |
| 5 | `deliveries` | 配送実績 | 個別配送のステータス・GPS |
| 6 | `reviews` | 相互評価レビュー | 配送完了後の5段階評価 |
| 7 | `payments` | 決済・支払い | 月次精算・手数料計算 |
| 8 | `notifications` | 通知 | プッシュ・アプリ内通知 |
| 9 | `messages` | チャットメッセージ | 荷主 ↔ ドライバー間連絡 |

### 1.2 リレーション定義（ER図）

```
users 1──N driver_profiles    ドライバーは1つの詳細プロフィールを持つ
users 1──N jobs               荷主は複数の案件を登録できる
jobs  1──N matches            1つの案件に複数ドライバーが応募可能
users 1──N matches            ドライバーは複数の案件に応募可能
matches    1──N deliveries    マッチングから複数回の配送が発生
deliveries 1──N reviews       配送完了後に荷主・ドライバー双方が評価
matches    1──N payments      マッチング単位で月次決済が発生
matches    1──N messages      マッチング単位でチャットルームが生成
users 1──N notifications      ユーザーごとに通知を配信
```

**ER図（テキスト表現）**

```
┌──────────┐     ┌──────────────────┐
│  users   │1───N│ driver_profiles  │
│          │     └──────────────────┘
│          │1───N┌──────────┐1───N┌────────────┐1───N┌──────────┐
│          │     │   jobs   │     │  matches   │     │deliveries│
│          │     └──────────┘     │            │     │          │1───N┌─────────┐
│          │1────────────────────N│            │     └──────────┘     │ reviews │
│          │                      │            │1───N┌──────────┐     └─────────┘
│          │                      │            │     │ payments │
│          │                      │            │     └──────────┘
│          │                      │            │1───N┌──────────┐
│          │                      │            │     │ messages │
│          │                      └────────────┘     └──────────┘
│          │1───N┌───────────────┐
│          │     │ notifications │
└──────────┘     └───────────────┘
```

| 親テーブル | 多重度 | 子テーブル | 説明 |
|-----------|--------|-----------|------|
| `users` | 1 : N | `driver_profiles` | ドライバーは1つの詳細プロフィールを持つ |
| `users` | 1 : N | `jobs` | 荷主は複数の案件を登録できる |
| `jobs` | 1 : N | `matches` | 1つの案件に複数ドライバーが応募可能 |
| `users` | 1 : N | `matches` | ドライバーは複数の案件に応募可能 |
| `matches` | 1 : N | `deliveries` | マッチングから複数回の配送が発生 |
| `deliveries` | 1 : N | `reviews` | 配送完了後に荷主・ドライバー双方が評価 |
| `matches` | 1 : N | `payments` | マッチング単位で月次決済が発生 |
| `matches` | 1 : N | `messages` | マッチング単位でチャットルームが生成 |
| `users` | 1 : N | `notifications` | ユーザーごとに通知を配信 |

### 1.3 テーブル詳細定義

---

#### `users` — ユーザー（荷主・ドライバー共通）

| カラム名 | 型 | 制約 | 説明 |
|---------|---|------|------|
| `id` | UUID | PK | ユーザー固有ID |
| `role` | ENUM | NOT NULL | shipper / driver / admin |
| `email` | VARCHAR(255) | UNIQUE | メールアドレス |
| `phone` | VARCHAR(20) | NOT NULL | 電話番号 |
| `name` | VARCHAR(100) | NOT NULL | 氏名（法人の場合は担当者名） |
| `company_name` | VARCHAR(200) | | 法人名（任意） |
| `avatar_url` | TEXT | | プロフィール画像URL |
| `is_verified` | BOOLEAN | DEFAULT false | 本人確認済みフラグ |
| `rating_avg` | DECIMAL(2,1) | DEFAULT 0.0 | 平均評価スコア（1.0〜5.0） |
| `rating_count` | INTEGER | DEFAULT 0 | 評価件数 |
| `status` | ENUM | NOT NULL | active / suspended / withdrawn |
| `created_at` | TIMESTAMPTZ | NOT NULL | 登録日時 |
| `updated_at` | TIMESTAMPTZ | NOT NULL | 更新日時 |

---

#### `driver_profiles` — ドライバー詳細プロフィール

| カラム名 | 型 | 制約 | 説明 |
|---------|---|------|------|
| `id` | UUID | PK | プロフィールID |
| `user_id` | UUID | FK → users | ユーザーID |
| `license_type` | ENUM | NOT NULL | 普通 / 中型 / 大型 / 大型特殊 |
| `license_number` | VARCHAR(20) | | 免許証番号 |
| `license_expiry` | DATE | | 免許有効期限 |
| `vehicle_type` | ENUM | NOT NULL | 軽 / 1t / 2t / 4t / 10t |
| `vehicle_number` | VARCHAR(20) | | 車両ナンバー |
| `has_refrigeration` | BOOLEAN | DEFAULT false | 冷蔵冷凍車の有無 |
| `operating_area` | GEOGRAPHY | | 活動エリア（ポリゴン） |
| `available_days` | JSONB | | 稼働可能曜日・時間帯 |
| `insurance_verified` | BOOLEAN | DEFAULT false | 任意保険確認済み |
| `badge_ids` | UUID[] | | 獲得バッジID配列 |

---

#### `jobs` — 配送案件（定期配送）

| カラム名 | 型 | 制約 | 説明 |
|---------|---|------|------|
| `id` | UUID | PK | 案件ID |
| `shipper_id` | UUID | FK → users | 荷主ユーザーID |
| `title` | VARCHAR(200) | NOT NULL | 案件タイトル |
| `description` | TEXT | | 案件詳細説明 |
| `origin_address` | TEXT | NOT NULL | 集荷先住所 |
| `origin_point` | GEOGRAPHY | NOT NULL | 集荷先座標（PostGIS） |
| `dest_address` | TEXT | NOT NULL | 配送先住所 |
| `dest_point` | GEOGRAPHY | NOT NULL | 配送先座標（PostGIS） |
| `distance_km` | DECIMAL(6,1) | | 推定配送距離（km） |
| `vehicle_type` | ENUM | NOT NULL | 必要車種 |
| `cargo_type` | ENUM | NOT NULL | 常温 / 冷蔵 / 冷凍 / 精密 |
| `schedule` | JSONB | NOT NULL | 定期スケジュール（曜日・時間帯・頻度） |
| `reward_per_trip` | INTEGER | NOT NULL | 1回あたり報酬（税込・円） |
| `contract_months` | INTEGER | DEFAULT 3 | 契約期間（月） |
| `status` | ENUM | NOT NULL | draft / open / matched / closed |
| `published_at` | TIMESTAMPTZ | | 公開日時 |
| `created_at` | TIMESTAMPTZ | NOT NULL | 作成日時 |

---

#### `matches` — マッチング（案件 ↔ ドライバーの紐付け）

| カラム名 | 型 | 制約 | 説明 |
|---------|---|------|------|
| `id` | UUID | PK | マッチングID |
| `job_id` | UUID | FK → jobs | 案件ID |
| `driver_id` | UUID | FK → users | ドライバーユーザーID |
| `status` | ENUM | NOT NULL | applied / approved / active / ended / cancelled |
| `applied_at` | TIMESTAMPTZ | NOT NULL | 応募日時 |
| `approved_at` | TIMESTAMPTZ | | 承認日時 |
| `started_at` | TIMESTAMPTZ | | 稼働開始日 |
| `ended_at` | TIMESTAMPTZ | | 終了日 |
| `cancel_reason` | TEXT | | キャンセル理由 |

---

#### `deliveries` — 個別配送実績

| カラム名 | 型 | 制約 | 説明 |
|---------|---|------|------|
| `id` | UUID | PK | 配送ID |
| `match_id` | UUID | FK → matches | マッチングID |
| `scheduled_date` | DATE | NOT NULL | 予定日 |
| `scheduled_time` | TIME | NOT NULL | 予定時刻 |
| `checked_in_at` | TIMESTAMPTZ | | 集荷チェックイン日時 |
| `completed_at` | TIMESTAMPTZ | | 配送完了日時 |
| `status` | ENUM | NOT NULL | scheduled / in_progress / completed / missed / cancelled |
| `gps_log` | JSONB | | GPS軌跡ログ |
| `photo_urls` | TEXT[] | | 完了証拠写真URL |
| `reward_amount` | INTEGER | | 確定報酬額 |

---

#### `reviews` — 相互評価レビュー

| カラム名 | 型 | 制約 | 説明 |
|---------|---|------|------|
| `id` | UUID | PK | レビューID |
| `delivery_id` | UUID | FK → deliveries | 配送ID |
| `reviewer_id` | UUID | FK → users | 評価する側のユーザーID |
| `reviewee_id` | UUID | FK → users | 評価される側のユーザーID |
| `rating` | INTEGER | NOT NULL | 評価スコア（1〜5） |
| `comment` | TEXT | | コメント |
| `created_at` | TIMESTAMPTZ | NOT NULL | 投稿日時 |

---

#### `payments` — 決済・支払い

| カラム名 | 型 | 制約 | 説明 |
|---------|---|------|------|
| `id` | UUID | PK | 決済ID |
| `match_id` | UUID | FK → matches | マッチングID |
| `period_start` | DATE | NOT NULL | 対象期間開始 |
| `period_end` | DATE | NOT NULL | 対象期間終了 |
| `total_deliveries` | INTEGER | NOT NULL | 対象配送数 |
| `subtotal` | INTEGER | NOT NULL | 小計（円） |
| `platform_fee` | INTEGER | NOT NULL | プラットフォーム手数料 |
| `tax` | INTEGER | NOT NULL | 消費税 |
| `total` | INTEGER | NOT NULL | 合計金額 |
| `status` | ENUM | NOT NULL | pending / paid / failed / refunded |
| `paid_at` | TIMESTAMPTZ | | 支払い完了日時 |
| `stripe_payment_id` | VARCHAR(100) | | Stripe決済ID |

---

#### `notifications` — 通知

| カラム名 | 型 | 制約 | 説明 |
|---------|---|------|------|
| `id` | UUID | PK | 通知ID |
| `user_id` | UUID | FK → users | 送信先ユーザーID |
| `type` | ENUM | NOT NULL | new_job / match_applied / match_approved / delivery_reminder / review_request / payment |
| `title` | VARCHAR(200) | NOT NULL | 通知タイトル |
| `body` | TEXT | | 通知本文 |
| `is_read` | BOOLEAN | DEFAULT false | 既読フラグ |
| `link_url` | TEXT | | 遷移先URL |
| `created_at` | TIMESTAMPTZ | NOT NULL | 送信日時 |

---

#### `messages` — チャットメッセージ

| カラム名 | 型 | 制約 | 説明 |
|---------|---|------|------|
| `id` | UUID | PK | メッセージID |
| `match_id` | UUID | FK → matches | マッチングID（チャットルーム） |
| `sender_id` | UUID | FK → users | 送信者ユーザーID |
| `body` | TEXT | NOT NULL | メッセージ本文 |
| `attachment_url` | TEXT | | 添付ファイルURL |
| `is_read` | BOOLEAN | DEFAULT false | 既読フラグ |
| `created_at` | TIMESTAMPTZ | NOT NULL | 送信日時 |

---

## 2. 画面一覧

本システムは3つのクライアント（ドライバーアプリ / 荷主アプリ / 管理画面）で構成します。タイミーのモバイルファーストUXとハコベルの業務効率化UIを融合した設計方針です。

### 2.1 ドライバーアプリ（iOS / Android）

React Nativeで開発し、案件検索から配送実行・収益管理までをアプリ内で完結させます。

| No. | 画面名 | 概要 | 主要UI要素 | 備考 |
|-----|--------|------|-----------|------|
| 1 | ログイン / 新規登録 | メール・SMS認証によるログイン | メール入力 / SMS認証コード / SNSログイン | Firebase Auth使用 |
| 2 | ドライバー登録 | 免許・車両・保険情報の登録と本人確認 | 免許証撮影 / 車両情報入力 / 保険証アップロード | eKYC連携 |
| 3 | ホーム（案件一覧） | エリア・条件に合う定期案件を一覧表示 | 曜日セレクタ / エリアフィルタ / 案件カード / 地図切替 | タイミー風UI |
| 4 | 案件詳細 | 案件のルート・条件・報酬の詳細確認 | ルート地図 / スケジュール表 / 報酬 / 荷主情報 / 応募ボタン | ワンタップ応募 |
| 5 | マイスケジュール | 定期案件の週間・月間スケジュール管理 | カレンダー / 案件ブロック / 空き時間レコメンド | 色分けで荷主別表示 |
| 6 | 配送実行 | 配送当日のチェックイン・ナビ・完了報告 | チェックインボタン / ナビ連携 / 写真撮影 / 完了報告 | GPS自動記録 |
| 7 | 収益管理 | 日次・月次の収益集計と振込管理 | 収益グラフ / 明細一覧 / 振込申請ボタン | 即日振込対応 |
| 8 | 評価・バッジ | 評価スコアと獲得バッジの確認 | 総合スコア / レビュー一覧 / バッジコレクション | |
| 9 | メッセージ | 荷主とのチャット | チャットルーム一覧 / メッセージ画面 / 画像送信 | match_id単位 |
| 10 | 設定 | プロフィール編集・通知設定 | プロフィール編集 / 通知ON/OFF / 退会 | |

### 2.2 荷主アプリ（Web / モバイル）

荷主向けのWebアプリ（Next.js）およびモバイル対応画面です。案件の登録・管理からドライバー管理・決済までをカバーします。

| No. | 画面名 | 概要 | 主要UI要素 | 備考 |
|-----|--------|------|-----------|------|
| 1 | ログイン / 新規登録 | メール認証によるログイン | メール入力 / パスワード / 法人情報登録 | |
| 2 | ダッシュボード | 案件状況・配送実績のサマリー表示 | KPIカード / 直近の配送 / アクションアラート | |
| 3 | 案件登録（ステップ式） | 定期配送案件の新規作成 | ルート設定 / 車種・荷物選択 / スケジュール設定 / 報酬設定 / 確認 | ハコベル参考UI |
| 4 | 案件一覧 | 登録済み案件のステータス管理 | ステータスフィルタ / 案件カード / 応募数表示 | |
| 5 | 案件詳細・応募管理 | 応募ドライバーの確認と承認 | 応募者リスト / プロフィール / 評価 / 承認・却下ボタン | |
| 6 | ドライバー管理 | 契約中ドライバーの実績一覧 | ドライバーカード / 配送実績グラフ / 契約更新 | |
| 7 | 配送トラッキング | リアルタイムの配送状況確認 | 地図上のドライバー位置 / 到着予定 / ステータス | v1.1以降 |
| 8 | 請求・支払い | 月次請求の確認と支払い | 請求一覧 / 明細 / 支払い方法管理 | Stripe連携 |
| 9 | メッセージ | ドライバーとのチャット | チャットルーム一覧 / メッセージ画面 | |
| 10 | 設定 | 企業情報・通知・アカウント管理 | 企業情報編集 / 通知設定 / メンバー管理 | |

### 2.3 管理画面（Web）

運営チーム向けの管理画面です。Next.jsで構築し、ユーザー審査・案件モニタリング・KPI管理を行います。

| No. | 画面名 | 概要 | 主要UI要素 | 備考 |
|-----|--------|------|-----------|------|
| 1 | ダッシュボード | 全体KPIの監視 | GMV / マッチング率 / キャンセル率 / NPS / ユーザー数推移 | |
| 2 | ユーザー管理 | 荷主・ドライバーの審査・管理 | ユーザー検索 / 詳細 / 本人確認ステータス / 停止操作 | |
| 3 | 案件管理 | 全案件のモニタリング | 案件検索 / ステータス一覧 / 異常検知アラート | |
| 4 | マッチング管理 | マッチング状況の監視と介入 | マッチング一覧 / 手動マッチ / キャンセル対応 | |
| 5 | 決済管理 | 請求・支払いの管理 | 決済一覧 / 未払いアラート / 返金処理 | |
| 6 | CS対応 | 問い合わせチケット管理 | チケット一覧 / 対応履歴 / エスカレーション | v1.1以降 |
| 7 | マスターデータ | エリア・車種・バッジなどのマスタ管理 | 各種マスタCRUD | |

---

## 3. 画面遷移概要

### 3.1 ドライバーアプリの主要フロー

ボトムナビゲーション（探す / スケジュール / メッセージ / マイページ）をベースとし、各タブから詳細画面へ遷移します。

- **案件探し → 応募**: ホーム → 案件詳細 → 応募確認 → 応募完了
- **配送実行**: マイスケジュール → 配送詳細 → 配送実行 → 完了報告 → 評価入力
- **収益確認**: 収益管理 → 明細詳細 → 振込申請
- **設定**: 設定 → プロフィール編集 / 通知設定

### 3.2 荷主アプリの主要フロー

- **案件登録**: ダッシュボード → 案件登録（ステップ式: ルート → 条件 → スケジュール → 報酬 → 確認 → 公開）
- **応募管理**: 案件一覧 → 案件詳細 → 応募管理 → 承認
- **ドライバー管理**: ドライバー管理 → 実績詳細 → 契約更新
- **決済**: 請求一覧 → 明細 → 支払い

### 3.3 共通画面

以下の画面は全クライアント共通で実装します。

- ログイン / 新規登録
- 利用規約
- プライバシーポリシー
- エラー画面（404 / 500）
- メンテナンス画面
