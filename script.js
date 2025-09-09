let age = prompt("Введіть ваш вік:");
age = Number(age);

if (age < 18) {
  alert("Заборонено");
} else if (age <= 60) {
  alert("Вітаємо!");
} else {
  alert("Рекомендується відпочинок");
}

let num1 = Number(prompt("Введіть перше число:"));
let num2 = Number(prompt("Введіть друге число:"));
let sign = prompt("Введіть знак:");
let result;

switch (sign) {
  case "+":
    result = num1 + num2;
    break;
  case "-":
    result = num1 - num2;
    break;
  case "*":
    result = num1 * num2;
    break;
  case "/":
    result = num1 / num2;
    break;
  default:
    result = "Що це??";
}
alert("Результат: " + result);

for (let i = 2; i <= 50; i += 2) {
  console.log(i);
}

let sum = 0;
for (let i = 1; i <= 100; i++) {
  sum += i;
}
console.log("Сума від 1 до 100:", sum);

while (true) {
  let input = prompt("Введіть щось (напишіть 'stop' щоб зупинити):");
  if (input === "stop") break;
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) return false;
  }
  return true;
}
console.log(isPrime(7));

function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("JS")); 

function getFactorial(n) {
  if (n === 0) return 1;
  return n * getFactorial(n - 1);
}
console.log(getFactorial(5));

let secret = Math.floor(Math.random() * 100) + 1;
let guess;
do {
  guess = Number(prompt("Відгадай число від 1 до 100:"));
  if (guess > secret) {
    alert("Менше");
  } else if (guess < secret) {
    alert("Більше");
  } else {
    alert("Правильно!");
  }
} while (guess !== secret);
