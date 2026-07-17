export type Category = "washoku" | "yoshoku" | "chuka";

export type Meal = {
  id: string;
  name: string;
  category: Category;
  emoji: string;
};

export type CategoryFilter = "all" | Category;

export const CATEGORY_LABELS: Record<CategoryFilter, string> = {
  all: "すべて",
  washoku: "和食",
  yoshoku: "洋食",
  chuka: "中華",
};

export const MEALS: Meal[] = [
  // 和食
  { id: "w01", name: "親子丼", category: "washoku", emoji: "🍗" },
  { id: "w02", name: "カレーライス", category: "washoku", emoji: "🍛" },
  { id: "w03", name: "味噌汁と焼き魚定食", category: "washoku", emoji: "🐟" },
  { id: "w04", name: "天丼", category: "washoku", emoji: "🍤" },
  { id: "w05", name: "うどん", category: "washoku", emoji: "🍜" },
  { id: "w06", name: "そば", category: "washoku", emoji: "🥢" },
  { id: "w07", name: "肉じゃが", category: "washoku", emoji: "🥔" },
  { id: "w08", name: "豚の生姜焼き", category: "washoku", emoji: "🥩" },
  { id: "w09", name: "おにぎりセット", category: "washoku", emoji: "🍙" },
  { id: "w10", name: "だし巻き卵定食", category: "washoku", emoji: "🥚" },
  // 洋食
  { id: "y01", name: "ハンバーグ", category: "yoshoku", emoji: "🍔" },
  { id: "y02", name: "オムライス", category: "yoshoku", emoji: "🍳" },
  { id: "y03", name: "パスタ・カルボナーラ", category: "yoshoku", emoji: "🍝" },
  { id: "y04", name: "グラタン", category: "yoshoku", emoji: "🧀" },
  { id: "y05", name: "ステーキ", category: "yoshoku", emoji: "🥩" },
  { id: "y06", name: "サンドイッチ", category: "yoshoku", emoji: "🥪" },
  { id: "y07", name: "ピザ", category: "yoshoku", emoji: "🍕" },
  { id: "y08", name: "ハッシュドビーフ", category: "yoshoku", emoji: "🍲" },
  { id: "y09", name: "コーンスープとパン", category: "yoshoku", emoji: "🥣" },
  { id: "y10", name: "ナポリタン", category: "yoshoku", emoji: "🍝" },
  // 中華
  { id: "c01", name: "麻婆豆腐", category: "chuka", emoji: "🌶️" },
  { id: "c02", name: "チャーハン", category: "chuka", emoji: "🍚" },
  { id: "c03", name: "餃子", category: "chuka", emoji: "🥟" },
  { id: "c04", name: "酢豚", category: "chuka", emoji: "🍍" },
  { id: "c05", name: "ラーメン", category: "chuka", emoji: "🍜" },
  { id: "c06", name: "春巻き", category: "chuka", emoji: "🌯" },
  { id: "c07", name: "回鍋肉", category: "chuka", emoji: "🥬" },
  { id: "c08", name: "エビチリ", category: "chuka", emoji: "🦐" },
  { id: "c09", name: "担々麺", category: "chuka", emoji: "🌶️" },
  { id: "c10", name: "中華丼", category: "chuka", emoji: "🥡" },
];

export function getMealById(id: string): Meal | undefined {
  return MEALS.find((meal) => meal.id === id);
}
