---
name: new-component
description: 新しいUIパーツ（コンポーネント）を決まった形式で作るスキル。/new-component のあとに PascalCase のコンポーネント名を渡すと使う。
allowed-tools: Write, Read, Glob
---

# New Component

$ARGUMENTS に渡された名前で、新しいUIコンポーネントを決まった形式で作成する。

## 引数

- `$ARGUMENTS` = コンポーネント名（PascalCase、例: `ChatMessage`）
- 空の場合は名前を聞いて終了する

## 手順

1. `src/components/` を Glob / Read で確認する
2. `src/components/$ARGUMENTS.tsx` が既にあれば上書きせず確認する
3. 下記の固定フォーマットでファイルを Write する
4. 作成したパスを報告する

## 固定フォーマット

ファイル: `src/components/$ARGUMENTS.tsx`

```tsx
type $ARGUMENTSProps = {
  // 必要な props をここに定義する
};

export default function $ARGUMENTS(props: $ARGUMENTSProps) {
  return (
    <div>
      {/* UI */}
    </div>
  );
}
```

## ルール

- TypeScript + React の関数コンポーネントのみ
- props 型名は必ず `$ARGUMENTSProps`
- 必ず `export default`
- インラインスタイル可。外部 CSS / CSS Modules は作らない
- 余計な依存（ライブラリ）を追加しない
- DB由来の値が必要なら `src/types/database.ts` の型を参照する
- コンポーネント本体以外のファイルは作らない
