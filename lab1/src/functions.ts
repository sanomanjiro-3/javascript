// Функція, що приймає рядок і число з параметром за замовчуванням
function repeatLabel(label: string, times: number = 3): string {
  if (times < 1) times = 1;
  return Array(times).fill(label).join(" | ");
}

// Приклади викликів
console.log(repeatLabel("TS"));       // використовує значення за замовчуванням (3)
console.log(repeatLabel("Hello", 2)); // 2 рази
