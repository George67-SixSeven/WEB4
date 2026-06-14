// глобальная переменная — видна везде
let globalVar = 'я глобальная';

function demo() {
  // локальная переменная — существует только внутри demo()
  let localVar = 'я локальная';

  console.log('Внутри функции:');
  console.log(globalVar); // доступна
  console.log(localVar);  // доступна
}

demo();

console.log('Снаружи функции:');
console.log(globalVar); // доступна

// console.log(localVar);
// ^ если убрать комментарий — будет ошибка:
// Uncaught ReferenceError: localVar is not defined
// потому что localVar существует только внутри функции demo()
