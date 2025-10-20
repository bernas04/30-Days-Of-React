const solveQuadratic = (a = 0, b = 0, c = 0) => {
    const delta = Math.sqrt(b * b - 4 * a * c)
    const x_plus = (-b + delta) / (2 * a)
    const x_minus = (-b - delta) / (2 * a)

    if (x_plus === x_minus)
        return {x_plus}
    return {x_minus, x_plus}
}

console.log(solveQuadratic())
console.log(solveQuadratic(1, 4, 4))
console.log(solveQuadratic(1, -1, -2)) 
console.log(solveQuadratic(1, 7, 12)) 
console.log(solveQuadratic(1, 0, -4))
console.log(solveQuadratic(1, -1, 0)) 

const printArray = (arr) => {
    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i])
    }
}
printArray([9, 8, 7, 6, 5, 4, 3, 2, 1, 10])

const showDateTime = () => {
    const now = new Date();
    const options = {
    month: '2-digit',
    day: '2-digit',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
    };
    return now.toLocaleString('en-US', options);
}
console.log(showDateTime())

const swapValues = (x, y) => `x => ${y}, y => ${x}`
console.log(swapValues(3,4))

const reverseArray = (arr) => {
    const returningArray = [];
    for (let i = arr.length - 1; i >= 0; i--){
        returningArray.push(arr[i])
    }
    return returningArray
}
console.log(reverseArray([1,2,3,4,5]))

const capitalizeArray = (arr) => {
    return arr.map((elem) => elem.toUpperCase())
}
console.log(capitalizeArray(["ola", "tudo", "bem"]))

const new_array = ["ola", "tudo", "bem", "comigo"]
const addItem = (item) => {
    new_array.push(item)
    console.log(new_array)
}
const removeItem = (item) => {
    const idx = new_array.indexOf(item)
    new_array.splice(idx, 1);
    console.log(new_array)
}
addItem("tambem")
removeItem("ola")

const evensAndOdds = (number) => {
    let numberOfOdds = 0;
    let numberOfEvens = 0;

    for (let i = 0; i <= number; i++) {
        if (i % 2 == 0) {
            numberOfOdds++;
        }
        else {
            numberOfEvens++;
        }
    }
    return `The number of odds are ${numberOfOdds}.\nThe number of evens are ${numberOfEvens}.`
}
console.log(evensAndOdds(100))

const sumNumbers = (...args) => {
    let sum = 0;
    for (const number of args)
    {
        sum += number;
    }
    return sum;
}
console.log(sumNumbers(1, 2, 3))
console.log(sumNumbers(1, 2, 3, 4))

const userIdGenerator = (size) => {
    let result = '';
    const characters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    
    // Loop to generate characters for the specified length
    for (let i = 0; i < size; i++) {
        const randomInd = Math.floor(Math.random() * characters.length);
        result += characters.charAt(randomInd);
    }
    return result;
}
console.log(userIdGenerator(10))