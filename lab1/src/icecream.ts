import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

type Size = "small" | "large";
type Topping = "chocolate" | "caramel" | "berries";

const SIZE_PRICE: Record<Size, number> = { small: 10, large: 25 };
const TOPPING_PRICE: Record<Topping, number> = {
  chocolate: 5,
  caramel: 6,
  berries: 10,
};
const MARSHMALLOW_PRICE = 5;

function calcPrice(
  size: Size,
  toppings: Topping[],
  marshmallow: boolean
): number {
  if (toppings.length < 1) {
    throw new Error("Потрібна щонайменше одна начинка.");
  }
  const base = SIZE_PRICE[size];
  const tops = toppings.reduce((sum, t) => sum + TOPPING_PRICE[t], 0);
  const extra = marshmallow ? MARSHMALLOW_PRICE : 0;
  return base + tops + extra;
}

function normalizeYesNo(s: string): boolean {
  return ["y", "yes", "так", "t", "true", "1"].includes(s.trim().toLowerCase());
}

function parseSize(s: string): Size {
  const v = s.trim().toLowerCase();
  if (v === "small" || v === "маленький" || v === "м") return "small";
  if (v === "large" || v === "великий" || v === "в") return "large";
  throw new Error("Невідомий розмір. Введи small/large або Маленький/Великий.");
}

function parseToppings(s: string): Topping[] {
  const map: Record<string, Topping> = {
    chocolate: "chocolate",
    "шоколад": "chocolate",
    caramel: "caramel",
    "карамель": "caramel",
    berries: "berries",
    "ягоди": "berries",
  };
  const list = s
    .split(/[,\s]+/)
    .map(x => x.trim().toLowerCase())
    .filter(Boolean)
    .map(x => map[x])
    .filter((x): x is Topping => !!x);

  return Array.from(new Set(list)); // унікальні начинки
}

async function main() {
  const rl = readline.createInterface({ input, output });

  try {
    const sizeStr = await rl.question(
      "Оберіть розмір (small/large | Маленький/Великий): "
    );
    const size = parseSize(sizeStr);

    const toppingsStr = await rl.question(
      "Введіть начинки через пробіл або кому (chocolate/caramel/berries | шоколад/карамель/ягоди): "
    );
    const toppings = parseToppings(toppingsStr);
    if (toppings.length < 1) throw new Error("Додайте хоча б одну начинку.");

    const marshStr = await rl.question("Маршмелоу? (y/n | так/ні): ");
    const marshmallow = normalizeYesNo(marshStr);

    const price = calcPrice(size, toppings, marshmallow);
    console.log(
      `\nРезультат: ${size} + ${toppings.join("+")}${marshmallow ? " + marshmallow" : ""} = ${price} грн`
    );
  } catch (e: any) {
    console.error("Помилка:", e.message);
  } finally {
    rl.close();
  }
}

if (require.main === module) {
  main();
}

export { calcPrice, Size, Topping };
