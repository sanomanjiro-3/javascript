"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcPrice = calcPrice;
const readline = __importStar(require("node:readline/promises"));
const node_process_1 = require("node:process");
const SIZE_PRICE = { small: 10, large: 25 };
const TOPPING_PRICE = {
    chocolate: 5,
    caramel: 6,
    berries: 10,
};
const MARSHMALLOW_PRICE = 5;
function calcPrice(size, toppings, marshmallow) {
    if (toppings.length < 1) {
        throw new Error("Потрібна щонайменше одна начинка.");
    }
    const base = SIZE_PRICE[size];
    const tops = toppings.reduce((sum, t) => sum + TOPPING_PRICE[t], 0);
    const extra = marshmallow ? MARSHMALLOW_PRICE : 0;
    return base + tops + extra;
}
function normalizeYesNo(s) {
    return ["y", "yes", "так", "t", "true", "1"].includes(s.trim().toLowerCase());
}
function parseSize(s) {
    const v = s.trim().toLowerCase();
    if (v === "small" || v === "маленький" || v === "м")
        return "small";
    if (v === "large" || v === "великий" || v === "в")
        return "large";
    throw new Error("Невідомий розмір. Введи small/large або Маленький/Великий.");
}
function parseToppings(s) {
    const map = {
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
        .filter((x) => !!x);
    return Array.from(new Set(list)); // унікальні начинки
}
async function main() {
    const rl = readline.createInterface({ input: node_process_1.stdin, output: node_process_1.stdout });
    try {
        const sizeStr = await rl.question("Оберіть розмір (small/large | Маленький/Великий): ");
        const size = parseSize(sizeStr);
        const toppingsStr = await rl.question("Введіть начинки через пробіл або кому (chocolate/caramel/berries | шоколад/карамель/ягоди): ");
        const toppings = parseToppings(toppingsStr);
        if (toppings.length < 1)
            throw new Error("Додайте хоча б одну начинку.");
        const marshStr = await rl.question("Маршмелоу? (y/n | так/ні): ");
        const marshmallow = normalizeYesNo(marshStr);
        const price = calcPrice(size, toppings, marshmallow);
        console.log(`\nРезультат: ${size} + ${toppings.join("+")}${marshmallow ? " + marshmallow" : ""} = ${price} грн`);
    }
    catch (e) {
        console.error("Помилка:", e.message);
    }
    finally {
        rl.close();
    }
}
if (require.main === module) {
    main();
}
//# sourceMappingURL=icecream.js.map