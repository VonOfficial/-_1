const price = Number(prompt("доход:"));
const range = prompt("Укажите промежуток времени (month, day, week):");

if (isNaN(price)) {
  throw new Error("Неверно указан доход.");
}

if ((range != "month" && range != "day" && range != "week")) {
  throw new Error("Неверно указан промежуток времени.");
}

const formattedPrice = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
}).format(price);


const result = `Ваш доход: ${formattedPrice} в ${range}.`;
console.log(result);

