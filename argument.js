function doubleIt (number){
    const doubled = number * 2
    console.log(number,doubled);
}
console.log('I will call the function')
doubleIt(23);
console.log('---------');
doubleIt(88);
console.log('-----');
doubleIt(873);
// function can be called with variable
const numbers = 55;
doubleIt(numbers);
const zill = 54;
doubleIt(zill);
function difference (num1,num2){
    const diff = num1 - num2;
    console.log(num1, num2, 'difference is', diff);
}
const faherAge = 40;
myAge = 10;
difference (faherAge,myAge);