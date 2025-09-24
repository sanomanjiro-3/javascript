"use strict";
// Функція, що приймає рядок і число з параметром за замовчуванням
function repeatLabel(label, times = 3) {
    if (times < 1)
        times = 1;
    return Array(times).fill(label).join(" | ");
}
// Приклади викликів
console.log(repeatLabel("TS")); // використовує значення за замовчуванням (3)
console.log(repeatLabel("Hello", 2)); // 2 рази
//# sourceMappingURL=functions.js.map