// Задача 2. Склад (task-2.js)
// Код написаний з використанням сучасного синтаксису приватних властивостей класів (символ #).
// У цьому рішенні ми використовуємо інкапсуляцію, щоб приховати масив товарів від прямого доступу ззовні.

class Storage {
  // Приватна властивість
  #items;

  constructor(items) {
    this.#items = items;
  }

  // Повертає масив товарів
  getItems() {
    return this.#items;
  }

  // Додає новий товар
  addItem(newItem) {
    this.#items.push(newItem);
  }

  // Видаляє товар, якщо він існує в масиві
  removeItem(itemToRemove) {
    const itemIndex = this.#items.indexOf(itemToRemove);
    if (itemIndex !== -1) {
      this.#items.splice(itemIndex, 1);
    }
  }
}

// Перевірка роботи класу

const storage = new Storage(['Nanitoids', 'Prolonger', 'Antigravitator']);
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator"]

storage.addItem('Droid');
console.log(storage.getItems()); // ["Nanitoids", "Prolonger", "Antigravitator", "Droid"]

storage.removeItem('Prolonger');
console.log(storage.getItems()); // ["Nanitoids", "Antigravitator", "Droid"]

storage.removeItem('Scaner');
console.log(storage.getItems()); // ["Nanitoids", "Antigravitator", "Droid"]
