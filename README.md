# Meal Picker（ランダム献立メーカー）

ボタン一つで今日のご飯をランダム提案する Web アプリです。

- カテゴリー絞り込み（すべて / 和食 / 洋食 / 中華）
- 再抽選とスロット風アニメーション
- お気に入り保存（ブラウザの LocalStorage）

## 技術スタック

- Next.js（App Router）
- TypeScript
- Tailwind CSS
- Vercel 向け静的デプロイ

## ローカル起動

```bash
npm install
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

## ビルド

```bash
npm run build
npm start
```

## Vercel へのデプロイ

1. このリポジトリを GitHub に push する
2. [Vercel](https://vercel.com) で「Add New Project」→ リポジトリを選択
3. Framework Preset は **Next.js** のまま、Build Command / Output はデフォルトで OK
4. Deploy

CLI でデプロイする場合:

```bash
npx vercel
```

本番反映:

```bash
npx vercel --prod
```

ログイン・データベースは不要です。お気に入りは端末のブラウザに保存されます。
