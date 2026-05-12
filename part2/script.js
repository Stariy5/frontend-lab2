class UserBasic {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  hello() {
    console.log(`Hi! My name is ${this.name}. And I am ${this.age} years old.`);
  }
}

function task1() {
  const name = prompt("Введите name:");
  if (name === null) return;

  const ageStr = prompt("Введите age:");
  if (ageStr === null) return;

  const age = Number(ageStr);
  const u = new UserBasic(name, age);
  u.hello();

  alert("Открой Console (F12) — сообщение выведено там.");
}

function UserFn(name, age) {
  this.name = name;
  this.age = age;
}

UserFn.prototype.hello = function () {
  console.log(`Hi! My name is ${this.name}. And I am ${this.age} years old.`);
};

function task2() {
  const name = prompt("Введите name:");
  if (name === null) return;

  const ageStr = prompt("Введите age:");
  if (ageStr === null) return;

  const age = Number(ageStr);
  const u = new UserFn(name, age);
  u.hello();

  alert("Открой Console (F12) — сообщение выведено там.");
}

class UserValidated {
  _tel = "";

  #age = 18;

  constructor(name, age, tel) {
    this.name = name;
    this.age = age; 
    this.tel = tel; 
  }

  get tel() {
    return this._tel;
  }

  set tel(value) {
    const ok = /^\+7\d{10}$/.test(value);
    if (!ok) throw new Error('tel должен быть вида "+7xxxxxxxxxx"');
    this._tel = value;
  }

  get age() {
    return this.#age;
  }

  set age(value) {
    if (!Number.isInteger(value) || value < 1 || value > 100) {
      throw new Error("age должен быть целым числом от 1 до 100");
    }
    this.#age = value;
  }

  hello() {
    console.log(`Hi! My name is ${this.name}. And I am ${this.age} years old.`);
  }
}

function task3_4() {
  const name = prompt("Введите name:");
  if (name === null) return;

  const ageStr = prompt("Введите age (1..100):");
  if (ageStr === null) return;

  const tel = prompt('Введите tel в формате "+7xxxxxxxxxx":');
  if (tel === null) return;

  try {
    const u = new UserValidated(name, Number(ageStr), tel);
    u.hello();
    alert("Ок. Открой Console (F12).");
  } catch (e) {
    alert("Ошибка: " + e.message);
  }
}

class Student extends UserValidated {
  #knowledge = 0;

  get knowledge() {
    return this.#knowledge;
  }

  learn() {
    this.#knowledge += 1;
  }

  hello() {
    console.log(
      `Hi! My name is ${this.name}. I am ${this.age} years old. And I am a student!`
    );
  }
}

function task5() {
  const name = prompt("Введите name:");
  if (name === null) return;

  const ageStr = prompt("Введите age (1..100):");
  if (ageStr === null) return;

  const tel = prompt('Введите tel в формате "+7xxxxxxxxxx":');
  if (tel === null) return;

  try {
    const s = new Student(name, Number(ageStr), tel);

    s.hello();
    console.log("knowledge =", s.knowledge);

    const timesStr = prompt("Сколько раз вызвать learn()?");
    if (timesStr === null) return;

    const times = Number(timesStr);
    for (let i = 0; i < times; i++) s.learn();

    console.log("knowledge after learn =", s.knowledge);

    alert("Готово. Результаты в Console (F12).");
  } catch (e) {
    alert("Ошибка: " + e.message);
  }
}

const originalReverse = Array.prototype.reverse;

function patchReverseToDuplicate() {
  Array.prototype.reverse = function () {
    const copy = this.slice();
    this.push(...copy);         
    return this;                
  };
}

function restoreReverse() {
  Array.prototype.reverse = originalReverse;
}

function task6() {
  patchReverseToDuplicate();

  const arrStr = prompt("Введите элементы массива через запятую (например: 1,2,3):");
  if (arrStr === null) return;

  const arr = arrStr.split(",").map((x) => x.trim());
  const result = arr.reverse();

  alert("Результат: " + JSON.stringify(result));

}

const choice = prompt(
  "Выберите задание OOP:\n" +
  "1 — class User\n" +
  "2 — function/prototype User\n" +
  "3/4 — tel+age с геттерами/сеттерами\n" +
  "5 — Student + knowledge/learn\n" +
  "6 — reverse() удваивает массив"
);

switch (choice) {
  case "1": task1(); break;
  case "2": task2(); break;
  case "3":
  case "4": task3_4(); break;
  case "5": task5(); break;
  case "6": task6(); break;
  default: alert("Ничего не выбрано");
}