// Задача 3. Конструктор рядків (task-3.js)
// Клас StringBuilder дозволяє зручно маніпулювати рядком,
// додаючи символи на початок, у кінець або з обох боків одночасно.

class StringBuilder {
  // Приватна властивість
  #value;

  constructor(initialValue) {
    this.#value = initialValue;
  }

  // Повертає поточне значення
  getValue() {
    return this.#value;
  }

  // Додає рядок у кінець
  padEnd(str) {
    this.#value += str;
  }

  // Додає рядок на початок
  padStart(str) {
    this.#value = str + this.#value;
  }

  // Додає рядок і на початок, і в кінець
  padBoth(str) {
    this.#value = str + this.#value + str;
  }
}

// Перевірка роботи класу
const builder = new StringBuilder('.');
console.log(builder.getValue()); // "."
builder.padStart('^');
console.log(builder.getValue()); // "^."
builder.padEnd('^');
console.log(builder.getValue()); // "^.^"
builder.padBoth('=');
console.log(builder.getValue()); // "=^.^="
