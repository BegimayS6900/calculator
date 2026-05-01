


let number1 = +prompt('Ведите первое число')
let operator = prompt('Введите оператора')
let number2 = +prompt('Ведите второе число')

if (operator === '+') {
    alert (number1 + number2)
} else if (operator === '-') {
    alert (number1 - number2)
} else if (operator === '*') {
    alert (number1 * number2)
} else if (operator === '/') {
    alert (number1 / number2)
} else {
    alert ('Что-то не правельно')
}