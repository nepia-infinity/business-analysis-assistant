# Business Analysis Assistant

商品・事業・アイデアを、Sakana AIの日本語特化LLM Sakana
Namazuで分析するSlackアプリです。分析結果はSlackに表形式で投稿されます。

## 対応フレームワーク

1. SWOT
2. 3C
3. 4P
4. 4C
5. VRIO
6. PEST
7. マッキンゼーの7S
8. SMART
9. ソーシャルスタイル
10. DESC法
11. 回避性燃料（引用：「変化を嫌う人」を動かすより引用）
12. アイデアに慣らすための戦術（引用：「変化を嫌う人」を動かすより引用）
13. SCQA
14. SBI

## 必要なもの

- [Slack CLI](https://docs.slack.dev/tools/slack-cli/)
- [Deno](https://deno.com/)
- [Git](https://git-scm.com/)
- Slack有料プランの開発用ワークスペース
- [Sakana AI APIキー](https://console.sakana.ai/)

各ツールのインストール・認証方法は公式サイトをご覧ください。

## セットアップ

```shell
git clone https://github.com/nepia-infinity/business-analysis-assistant.git
cd business-analysis-assistant
```

`.env.example` を参考に `.env` を作成します。

```dotenv
SAKANA_AI_API_KEY=fish_...
BUSINESS_ANALYSIS_DEFAULT_CHANNEL_ID=C0123456789
```

APIキーと、分析結果のデフォルト投稿先チャンネルIDを設定してください。APIキーはGitに登録しないでください。

## ローカル実行

```shell
slack run
```

別のターミナルでトリガーを作成します。

```shell
slack trigger create --trigger-def triggers/business_analysis_framework_trigger.ts
```

発行されたShortcut URLから分析フォームを開きます。

## デプロイ

```shell
slack env set SAKANA_AI_API_KEY "fish_..."
slack env set BUSINESS_ANALYSIS_DEFAULT_CHANNEL_ID "C0123456789"
slack deploy
slack trigger create --trigger-def triggers/business_analysis_framework_trigger.ts
```

ローカル版の `.env` とトリガーはデプロイ版に引き継がれません。

## 開発

```shell
deno task test
deno check manifest.ts
```

フレームワークの追加は `frameworks/` と `frameworks/index.ts`
を編集します。開発ルールは [AGENTS.md](AGENTS.md) を参照してください。

※ 分析はフォームの入力情報に基づきます。Web検索・コード実行は使用していません。
