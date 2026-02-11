function square(number) {
  return number * number;
}

function multiplyByTen(number) {
  return number * 10;
}

const userInput = prompt("Entre un nombre entier :");

const userNumber = Number(userInput);

const squaredResult = square(userNumber);
console.log(squaredResult);

const finalResult = multiplyByTen(squaredResult);
console.log(finalResult);
