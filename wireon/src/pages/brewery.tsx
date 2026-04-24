import { Link } from "wouter";
import { motion } from "framer-motion";
import { Beer, Flame, Hourglass, Droplets, Wheat, ExternalLink, Lightbulb, Star, Percent, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useI18n, type Lang } from "@/lib/i18n";

const brewerySnapshotRu = {
  brewery: {
    title: "Brewery — варка напитков",
    subtitle: "Полное руководство по плагину Brewery: ингредиенты, варка, дистилляция и выдержка.",
    official_link: "Официальная вики плагина",
    back: "На главную",
    how_title: "Как варить",
    how_intro:
      "Brewery позволяет варить настоящий алкоголь из обычных предметов Minecraft. Итоговое качество — 0–10 ★ в зависимости от точности шагов.",
    step1_t: "1. Котёл",
    step1_d: "Поставь котёл, налей воду и зажги огонь снизу. Когда вода закипит — кидай ингредиенты.",
    step2_t: "2. Ингредиенты",
    step2_d: "Кидай нужные ингредиенты ПКМ по котлу. Каждый рецепт требует строгого набора и количества.",
    step3_t: "3. Варка",
    step3_d: "Жди ровно столько минут, сколько указано. ПКМ по котлу пустыми бутылками — разлей напиток.",
    step4_t: "4. Дистилляция",
    step4_d: "Если рецепт требует — поставь бутылки в варочный стенд с порохом огнемёта. Стенд сделает нужное число прогонов автоматически.",
    step5_t: "5. Выдержка",
    step5_d: "Поставь бочки из нужного дерева и положи бутылки внутрь. 1 день в Minecraft = 1 год выдержки.",
    recipes_title: "Рецепты оригинального плагина",
    recipes_intro: "Это базовые рецепты из стандартного config.yml. Не все могут быть включены на сервере.",
    ing_label: "Ингредиенты",
    cook_label: "Варка",
    distill_label: "Дистилляция",
    age_label: "Выдержка",
    no_distill: "не требуется",
    no_age: "не требуется",
    min: "мин",
    runs: "прогон(ов)",
    year: "год",
    years: "лет",
    tip_title: "Совет",
    tip_text: "Точные значения — основа высокого качества. Лучше ещё раз проверь рецепт.",
    accuracy_label: "Точность рецепта",
    alc_label: "Алкоголь",
    effects_label: "Эффекты",
    no_effects: "нет",
    per_run: "1 прогон = {sec} секунд",
    sec: "сек",
    search_placeholder: "Поиск по названию или ингредиенту…",
  },
} as const;

const brewerySnapshotEn = {
  brewery: {
    title: "Brewery — drink brewing",
    subtitle: "Full guide for the Brewery plugin: ingredients, cooking, distillation and aging.",
    official_link: "Official plugin wiki",
    back: "Back to home",
    how_title: "How to brew",
    how_intro:
      "Brewery lets you brew real alcohol from regular Minecraft items. The final drink has a quality of 0–10 ★ depending on how accurate every step is.",
    step1_t: "1. Cauldron",
    step1_d: "Place a cauldron, fill it with water and light a fire below it. Once the water bubbles, you can drop ingredients in.",
    step2_t: "2. Ingredients",
    step2_d: "Drop the required ingredients into the cauldron (right-click with the item). Each recipe needs a strict set and amount.",
    step3_t: "3. Cook time",
    step3_d: "Wait exactly as many minutes as the recipe says. Right-click the cauldron with empty hand using glass bottles to bottle the brew.",
    step4_t: "4. Distillation",
    step4_d: "If a recipe requires it — put the bottles in a brewing stand with blaze powder. The stand will perform the right number of runs automatically.",
    step5_t: "5. Aging",
    step5_d: "Place wooden barrels and put bottles inside. Each Minecraft day = 1 year of aging.",
    recipes_title: "Original plugin recipes",
    recipes_intro: "These are the default recipes from the standard Brewery config.yml. Not all may be enabled on the server.",
    ing_label: "Ingredients",
    cook_label: "Cook",
    distill_label: "Distillation",
    age_label: "Aging",
    no_distill: "not needed",
    no_age: "not needed",
    min: "min",
    runs: "run(s)",
    year: "year",
    years: "years",
    tip_title: "Tip",
    tip_text: "Exact values are the key to high quality. Double-check the recipe before brewing.",
    accuracy_label: "Recipe accuracy",
    alc_label: "Alcohol",
    effects_label: "Effects",
    no_effects: "none",
    per_run: "1 run = {sec} sec",
    sec: "sec",
    search_placeholder: "Search by name or ingredient…",
  },
} as const;

type IngredientKey =
  | "wheat" | "sugar_cane" | "potato" | "lily" | "grass" | "sweet_berries"
  | "egg" | "milk" | "sugar" | "apple" | "cocoa" | "red_mushroom"
  | "blue_agave" | "snowball";

type WoodKey = "birch" | "oak" | "dark_oak" | "cherry" | "any_oak" | "none";

type EffectKey = "drunk" | "poison" | "wakefulness" | "blindness" | "nausea" | "weakness";

interface Ingredient { key: IngredientKey; count: number; }

interface Recipe {
  key: string;
  name: { ru: string; en: string; uk: string; zh: string };
  ingredients: Ingredient[];
  cookMin: number;
  distillRuns: number;
  distillSec: number;        // seconds per distillation run
  ageYears: number;
  wood: WoodKey;
  accuracy: number;          // 1-10 stars
  alcoholMl: number;         // alcohol % (named ml in user's example)
  effects: { key: EffectKey; from: number; to: number }[]; // duration seconds
  color: string;
  glow: string;              // rgba glow color
}

const RECIPES: Recipe[] = [
  {
    key: "wheatbeer",
    name: { ru: "Пшеничное пиво", en: "Wheat Beer", uk: "Пшеничне пиво", zh: "小麦啤酒" },
    ingredients: [{ key: "wheat", count: 6 }],
    cookMin: 8, distillRuns: 0, distillSec: 0, ageYears: 2, wood: "birch",
    accuracy: 7, alcoholMl: 6,
    effects: [{ key: "drunk", from: 30, to: 60 }],
    color: "#f5deb3", glow: "rgba(245,222,179,0.55)",
  },
  {
    key: "beer",
    name: { ru: "Пиво", en: "Beer", uk: "Пиво", zh: "啤酒" },
    ingredients: [{ key: "wheat", count: 6 }],
    cookMin: 8, distillRuns: 0, distillSec: 0, ageYears: 3, wood: "any_oak",
    accuracy: 7, alcoholMl: 7,
    effects: [{ key: "drunk", from: 40, to: 70 }],
    color: "#c69c4f", glow: "rgba(198,156,79,0.55)",
  },
  {
    key: "darkbeer",
    name: { ru: "Тёмное пиво", en: "Dark Beer", uk: "Темне пиво", zh: "黑啤酒" },
    ingredients: [{ key: "wheat", count: 6 }],
    cookMin: 8, distillRuns: 0, distillSec: 0, ageYears: 8, wood: "dark_oak",
    accuracy: 8, alcoholMl: 7,
    effects: [{ key: "drunk", from: 50, to: 80 }],
    color: "#3a1e10", glow: "rgba(120,60,30,0.6)",
  },
  {
    key: "mead",
    name: { ru: "Медовуха", en: "Mead", uk: "Медовуха", zh: "蜂蜜酒" },
    ingredients: [{ key: "sugar_cane", count: 6 }],
    cookMin: 4, distillRuns: 0, distillSec: 0, ageYears: 4, wood: "oak",
    accuracy: 8, alcoholMl: 14,
    effects: [{ key: "drunk", from: 60, to: 100 }],
    color: "#e8c046", glow: "rgba(232,192,70,0.6)",
  },
  {
    key: "rum",
    name: { ru: "Ром", en: "Rum", uk: "Ром", zh: "朗姆酒" },
    ingredients: [{ key: "sugar_cane", count: 18 }],
    cookMin: 6, distillRuns: 2, distillSec: 40, ageYears: 5, wood: "oak",
    accuracy: 8, alcoholMl: 50,
    effects: [{ key: "drunk", from: 90, to: 150 }, { key: "nausea", from: 10, to: 20 }],
    color: "#7b4422", glow: "rgba(180,90,40,0.55)",
  },
  {
    key: "vodka",
    name: { ru: "Водка", en: "Vodka", uk: "Горілка", zh: "伏特加" },
    ingredients: [{ key: "potato", count: 10 }],
    cookMin: 12, distillRuns: 3, distillSec: 40, ageYears: 0, wood: "none",
    accuracy: 8, alcoholMl: 40,
    effects: [{ key: "drunk", from: 80, to: 140 }],
    color: "#f0f0f0", glow: "rgba(220,230,255,0.6)",
  },
  {
    key: "whiskey",
    name: { ru: "Виски", en: "Whiskey", uk: "Віскі", zh: "威士忌" },
    ingredients: [{ key: "wheat", count: 10 }],
    cookMin: 9, distillRuns: 1, distillSec: 40, ageYears: 12, wood: "oak",
    accuracy: 9, alcoholMl: 40,
    effects: [{ key: "drunk", from: 100, to: 170 }],
    color: "#a8631d", glow: "rgba(200,120,40,0.55)",
  },
  {
    key: "gin",
    name: { ru: "Джин", en: "Gin", uk: "Джин", zh: "金酒" },
    ingredients: [{ key: "wheat", count: 12 }, { key: "lily", count: 8 }],
    cookMin: 10, distillRuns: 2, distillSec: 40, ageYears: 0, wood: "none",
    accuracy: 8, alcoholMl: 38,
    effects: [{ key: "drunk", from: 70, to: 120 }],
    color: "#e8f0e0", glow: "rgba(220,240,210,0.6)",
  },
  {
    key: "tequila",
    name: { ru: "Текила", en: "Tequila", uk: "Текіла", zh: "龙舌兰" },
    ingredients: [{ key: "blue_agave", count: 8 }],
    cookMin: 10, distillRuns: 2, distillSec: 50, ageYears: 1, wood: "oak",
    accuracy: 8, alcoholMl: 38,
    effects: [{ key: "drunk", from: 80, to: 130 }, { key: "wakefulness", from: 30, to: 60 }],
    color: "#ddd58e", glow: "rgba(220,210,140,0.6)",
  },
  {
    key: "absinthe",
    name: { ru: "Абсент", en: "Absinthe", uk: "Абсент", zh: "苦艾酒" },
    ingredients: [{ key: "grass", count: 15 }],
    cookMin: 3, distillRuns: 6, distillSec: 80, ageYears: 0, wood: "none",
    accuracy: 9, alcoholMl: 80,
    effects: [
      { key: "poison", from: 15, to: 25 },
      { key: "drunk", from: 120, to: 200 },
      { key: "blindness", from: 5, to: 10 },
    ],
    color: "#7eba43", glow: "rgba(126,186,67,0.7)",
  },
  {
    key: "wine",
    name: { ru: "Вино", en: "Wine", uk: "Вино", zh: "葡萄酒" },
    ingredients: [{ key: "sweet_berries", count: 6 }],
    cookMin: 2, distillRuns: 0, distillSec: 0, ageYears: 20, wood: "oak",
    accuracy: 9, alcoholMl: 12,
    effects: [{ key: "drunk", from: 60, to: 110 }],
    color: "#7e1c2c", glow: "rgba(170,30,50,0.6)",
  },
  {
    key: "eggnog",
    name: { ru: "Эгг-ног", en: "Eggnog", uk: "Еґноґ", zh: "蛋酒" },
    ingredients: [{ key: "egg", count: 3 }, { key: "milk", count: 8 }, { key: "sugar", count: 10 }],
    cookMin: 3, distillRuns: 0, distillSec: 0, ageYears: 2, wood: "oak",
    accuracy: 7, alcoholMl: 10,
    effects: [{ key: "drunk", from: 30, to: 60 }],
    color: "#fbe9b6", glow: "rgba(251,233,182,0.6)",
  },
  {
    key: "apple-mead",
    name: { ru: "Яблочная медовуха", en: "Apple Mead", uk: "Яблучна медовуха", zh: "苹果蜜酒" },
    ingredients: [{ key: "sugar_cane", count: 6 }, { key: "apple", count: 2 }],
    cookMin: 6, distillRuns: 0, distillSec: 0, ageYears: 4, wood: "birch",
    accuracy: 8, alcoholMl: 14,
    effects: [{ key: "drunk", from: 60, to: 100 }],
    color: "#e89c2b", glow: "rgba(232,156,43,0.6)",
  },
  {
    key: "apple-liquor",
    name: { ru: "Яблочный ликёр", en: "Apple Liquor", uk: "Яблучний лікер", zh: "苹果利口酒" },
    ingredients: [{ key: "apple", count: 8 }, { key: "sugar", count: 8 }],
    cookMin: 8, distillRuns: 1, distillSec: 40, ageYears: 4, wood: "birch",
    accuracy: 8, alcoholMl: 30,
    effects: [{ key: "drunk", from: 70, to: 110 }],
    color: "#cc8e3a", glow: "rgba(204,142,58,0.6)",
  },
  {
    key: "cherry-liquor",
    name: { ru: "Вишнёвый ликёр", en: "Cherry Liquor", uk: "Вишневий лікер", zh: "樱桃利口酒" },
    ingredients: [{ key: "sweet_berries", count: 12 }, { key: "sugar", count: 5 }],
    cookMin: 4, distillRuns: 1, distillSec: 40, ageYears: 2, wood: "cherry",
    accuracy: 8, alcoholMl: 25,
    effects: [{ key: "drunk", from: 60, to: 100 }],
    color: "#a3263a", glow: "rgba(163,38,58,0.6)",
  },
  {
    key: "coffee",
    name: { ru: "Кофе", en: "Coffee", uk: "Кава", zh: "咖啡" },
    ingredients: [{ key: "cocoa", count: 3 }, { key: "milk", count: 1 }, { key: "sugar", count: 1 }],
    cookMin: 2, distillRuns: 0, distillSec: 0, ageYears: 0, wood: "none",
    accuracy: 6, alcoholMl: 0,
    effects: [{ key: "wakefulness", from: 60, to: 120 }],
    color: "#3b1d0f", glow: "rgba(120,70,40,0.6)",
  },
  {
    key: "mushroom-vodka",
    name: { ru: "Грибная водка", en: "Mushroom Vodka", uk: "Грибна горілка", zh: "蘑菇伏特加" },
    ingredients: [{ key: "potato", count: 10 }, { key: "red_mushroom", count: 5 }],
    cookMin: 18, distillRuns: 4, distillSec: 60, ageYears: 0, wood: "none",
    accuracy: 9, alcoholMl: 35,
    effects: [
      { key: "drunk", from: 80, to: 140 },
      { key: "nausea", from: 20, to: 40 },
      { key: "weakness", from: 15, to: 30 },
    ],
    color: "#d0bfa6", glow: "rgba(208,191,166,0.6)",
  },
];

const INGREDIENT_NAMES: Record<IngredientKey, Record<Lang, string>> = {
  wheat:         { ru: "пшеницы",          en: "wheat",                uk: "пшениці",           zh: "小麦" },
  sugar_cane:    { ru: "сахарного тростника", en: "sugar cane",       uk: "цукрової тростини", zh: "甘蔗" },
  potato:        { ru: "картофеля",        en: "potato",               uk: "картоплі",          zh: "马铃薯" },
  lily:          { ru: "ландышей",         en: "lily of the valley",   uk: "конвалій",          zh: "铃兰" },
  grass:         { ru: "травы",            en: "grass",                uk: "трави",             zh: "草" },
  sweet_berries: { ru: "сладких ягод",     en: "sweet berries",        uk: "солодких ягід",     zh: "甜浆果" },
  egg:           { ru: "яйца",             en: "egg",                  uk: "яйця",              zh: "鸡蛋" },
  milk:          { ru: "ведра молока",     en: "milk bucket",          uk: "відра молока",      zh: "桶装牛奶" },
  sugar:         { ru: "сахара",           en: "sugar",                uk: "цукру",             zh: "糖" },
  apple:         { ru: "яблок",            en: "apple",                uk: "яблук",             zh: "苹果" },
  cocoa:         { ru: "какао-бобов",      en: "cocoa beans",          uk: "какао-бобів",       zh: "可可豆" },
  red_mushroom:  { ru: "красных грибов",   en: "red mushroom",         uk: "червоних грибів",   zh: "红蘑菇" },
  blue_agave:    { ru: "голубой агавы",    en: "blue agave",           uk: "блакитної агави",   zh: "蓝色龙舌兰" },
  snowball:      { ru: "снежков",          en: "snowball",             uk: "сніжок",            zh: "雪球" },
};

const WOOD_NAMES: Record<WoodKey, Record<Lang, string>> = {
  birch:    { ru: "Берёза",         en: "Birch",         uk: "Береза",          zh: "白桦" },
  oak:      { ru: "Дуб",            en: "Oak",           uk: "Дуб",             zh: "橡木" },
  dark_oak: { ru: "Тёмный дуб",     en: "Dark Oak",      uk: "Темний дуб",      zh: "深色橡木" },
  cherry:   { ru: "Вишня",          en: "Cherry",        uk: "Вишня",           zh: "樱花木" },
  any_oak:  { ru: "Любой дуб",      en: "Any Oak",       uk: "Будь-який дуб",   zh: "任意橡木" },
  none:     { ru: "—",              en: "—",             uk: "—",               zh: "—" },
};

const EFFECT_NAMES: Record<EffectKey, Record<Lang, string>> = {
  drunk:       { ru: "Опьянение",   en: "Drunk",         uk: "Сп'яніння",       zh: "醉酒" },
  poison:      { ru: "Отравление",  en: "Poison",        uk: "Отруєння",        zh: "中毒" },
  wakefulness: { ru: "Бодрость",    en: "Wakefulness",   uk: "Бадьорість",      zh: "清醒" },
  blindness:   { ru: "Слепота",     en: "Blindness",     uk: "Сліпота",         zh: "失明" },
  nausea:      { ru: "Тошнота",     en: "Nausea",        uk: "Нудота",          zh: "反胃" },
  weakness:    { ru: "Слабость",    en: "Weakness",      uk: "Слабкість",       zh: "虚弱" },
};

function pickName(r: Recipe, lang: Lang): string {
  return r.name[lang] || r.name.en;
}

export default function Brewery() {
  const { t: tFull, lang: rawLang } = useI18n();
  // Brewery only supports Russian or English: ru/uk → ru, others → en
  const lang: Lang = rawLang === "ru" || rawLang === "uk" ? "ru" : "en";
  const t = lang === rawLang ? tFull : (lang === "ru" ? brewerySnapshotRu : brewerySnapshotEn);
  const [filter, setFilter] = useState("");

  const filtered = filter.trim()
    ? RECIPES.filter((r) => {
        const q = filter.toLowerCase();
        if (pickName(r, lang).toLowerCase().includes(q)) return true;
        return r.ingredients.some((i) => INGREDIENT_NAMES[i.key][lang].toLowerCase().includes(q));
      })
    : RECIPES;

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl">
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8 space-y-3">
        <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/10 border border-primary/20">
          <Beer className="w-7 h-7 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
          {t.brewery.title}
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{t.brewery.subtitle}</p>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <a
            href="https://brewery.fandom.com/ru/wiki/%D0%A1%D0%BF%D0%B8%D1%81%D0%BE%D0%BA_%D0%9D%D0%B0%D0%BF%D0%B8%D1%82%D0%BA%D0%BE%D0%B2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" size="sm" className="gap-2 border-primary/30 hover:bg-primary/10">
              <ExternalLink className="w-4 h-4" />
              {t.brewery.official_link}
            </Button>
          </a>
          <Link href="/">
            <Button variant="ghost" size="sm">{t.brewery.back}</Button>
          </Link>
        </div>
      </motion.div>

      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-card border border-border/50 rounded-2xl p-6 mb-8"
      >
        <h2 className="text-xl font-bold mb-2">{t.brewery.how_title}</h2>
        <p className="text-sm text-muted-foreground mb-5">{t.brewery.how_intro}</p>
        <div className="grid md:grid-cols-5 gap-3">
          <Step icon={Flame} title={t.brewery.step1_t} desc={t.brewery.step1_d} />
          <Step icon={Wheat} title={t.brewery.step2_t} desc={t.brewery.step2_d} />
          <Step icon={Hourglass} title={t.brewery.step3_t} desc={t.brewery.step3_d} />
          <Step icon={Droplets} title={t.brewery.step4_t} desc={t.brewery.step4_d} />
          <Step icon={Beer} title={t.brewery.step5_t} desc={t.brewery.step5_d} />
        </div>
        <div className="mt-5 flex items-start gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90">
          <Lightbulb className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-400" />
          <span><strong>{t.brewery.tip_title}.</strong> {t.brewery.tip_text}</span>
        </div>
      </motion.section>

      <div className="mb-5 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <h2 className="text-2xl font-bold">{t.brewery.recipes_title}</h2>
        <input
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder={t.brewery.search_placeholder}
          className="w-full sm:w-72 px-4 py-2 rounded-xl bg-card border border-border/60 focus:border-primary/50 focus:outline-none text-sm"
          data-testid="input-brewery-search"
        />
      </div>
      <p className="text-xs text-muted-foreground mb-4">{t.brewery.recipes_intro}</p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((r, i) => (
          <RecipeCard key={r.key} recipe={r} index={i} lang={lang} t={t} />
        ))}
      </div>
    </div>
  );
}

function RecipeCard({ recipe: r, index: i, lang, t }: { recipe: Recipe; index: number; lang: Lang; t: any }) {
  const yearLabel = (n: number) => `${n} ${n === 1 ? t.brewery.year : t.brewery.years}`;
  const stars = Math.round(r.accuracy);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(i * 0.03, 0.4) }}
      className="relative group"
      data-testid={`recipe-${r.key}`}
    >
      {/* Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
        style={{ background: r.glow }}
      />
      <div className="relative bg-card border border-border/50 rounded-2xl overflow-hidden hover:border-primary/40 transition-colors h-full">
        <div className="h-2 w-full" style={{ background: r.color }} />
        <div className="p-5 space-y-3">
          <div className="flex items-center gap-3">
            <div
              aria-hidden
              className="relative w-14 h-14 rounded-xl border border-border/60 bg-background/40 flex items-center justify-center overflow-hidden flex-shrink-0"
              style={{ boxShadow: `0 0 18px ${r.glow}` }}
            >
              <span
                className="block w-9 h-10 rounded-b-full rounded-t-md"
                style={{
                  background: `linear-gradient(180deg, ${r.color} 0%, ${r.color} 60%, rgba(0,0,0,0.25) 100%)`,
                  boxShadow: `inset 0 -6px 8px rgba(0,0,0,0.25), inset 0 4px 6px rgba(255,255,255,0.18), 0 0 12px ${r.glow}`,
                }}
              />
              <span
                className="absolute top-1 w-3 h-2 rounded-sm bg-foreground/30"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-lg leading-tight truncate">{pickName(r, lang)}</h3>
              <div className="flex items-center gap-1 mt-0.5">
                {Array.from({ length: 10 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-2.5 h-2.5 ${idx < stars ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <Field label={t.brewery.ing_label}>
            <ul className="text-sm space-y-1">
              {r.ingredients.map((it, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <Wheat className="w-3.5 h-3.5 text-muted-foreground" />
                  <span>{it.count}× {INGREDIENT_NAMES[it.key][lang]}</span>
                </li>
              ))}
            </ul>
          </Field>

          <Row icon={Hourglass} label={t.brewery.cook_label}>
            {r.cookMin} {t.brewery.min}
          </Row>

          <Row icon={Droplets} label={t.brewery.distill_label}>
            {r.distillRuns
              ? <>
                  {r.distillRuns} {t.brewery.runs}
                  <span className="text-muted-foreground/70"> · {t.brewery.per_run.replace("{sec}", String(r.distillSec))}</span>
                </>
              : <span className="text-muted-foreground/70">{t.brewery.no_distill}</span>}
          </Row>

          <Row icon={Beer} label={t.brewery.age_label}>
            {r.ageYears
              ? <>{yearLabel(r.ageYears)}<span className="text-muted-foreground/70"> · {WOOD_NAMES[r.wood][lang]}</span></>
              : <span className="text-muted-foreground/70">{t.brewery.no_age}</span>}
          </Row>

          <Row icon={Star} label={t.brewery.accuracy_label}>
            {r.accuracy} / 10 ★
          </Row>

          <Row icon={Percent} label={t.brewery.alc_label}>
            {r.alcoholMl > 0 ? <>{r.alcoholMl}%</> : <span className="text-muted-foreground/70">—</span>}
          </Row>

          <Row icon={Sparkles} label={t.brewery.effects_label}>
            {r.effects.length === 0 ? (
              <span className="text-muted-foreground/70">{t.brewery.no_effects}</span>
            ) : (
              <span>
                {r.effects.map((e, k) => (
                  <span key={k}>
                    {k > 0 && ", "}
                    {EFFECT_NAMES[e.key][lang]} {e.from}–{e.to} {t.brewery.sec}
                  </span>
                ))}
              </span>
            )}
          </Row>
        </div>
      </div>
    </motion.div>
  );
}

function Step({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <div className="p-4 rounded-xl bg-background/50 border border-border/40">
      <Icon className="w-5 h-5 text-primary mb-2" />
      <p className="text-sm font-bold">{title}</p>
      <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{desc}</p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground/70 mb-1">{label}</p>
      {children}
    </div>
  );
}

function Row({ icon: Icon, label, children }: { icon: any; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2 text-xs leading-snug">
      <Icon className="w-3.5 h-3.5 mt-0.5 text-primary/70 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <span className="font-semibold uppercase tracking-wider text-[10px] text-muted-foreground/80">{label}: </span>
        <span className="text-foreground/90">{children}</span>
      </div>
    </div>
  );
}
