const number = Number(prompt("Number A"));
const number2 = Number(prompt("Number B"));
const sign = prompt("Operation (*, /, +, -)");
let result;

if (isNaN(number)) {
  throw new Error("Неверно указан номер");
}
if (isNaN(number2)) {
  throw new Error("Неверно указан номер");
}

switch (sign) {
  case "*":
    result = number * number2;
    break;
  case "/":
    result = number / number2;
    break;
  case "+":
    result = number + number2;
    break;
  case "-":
    result = number - number2;
    break;
  default:
    throw new Error("Неправильный знак");
}

console.log(result);

