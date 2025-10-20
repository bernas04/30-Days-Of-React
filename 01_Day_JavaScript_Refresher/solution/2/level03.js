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

const generateColors = (type, numberOfColors) => {
    let generatedValues = []
    for (let i = 0; i < numberOfColors; i++)
    {
        if (type.toLowerCase() == "hexa")
        {
            const possibleValues = "0123456789abcdef"
            let hexCode = "#"
            for (let j = 0; j < 6; j++) {
                hexCode += possibleValues[Math.floor(Math.random() * possibleValues.length)]
            }
            generatedValues.push(hexCode)
        }
        else if (type.toLowerCase() == "rgb")
        {
            generatedValues.push(`rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`)
        }
        else {
            throw new Error("Invalid color type.")
        }
    }
    return generatedValues
}
console.log(generateColors("rgb", 4))

const shuffleArray = (arr) => {
    let shufArray = []
    let clonedArray = [...arr]

    for (let i = 0; i < arr.length; i++)
    {
        let value = clonedArray[Math.floor(Math.random() * clonedArray.length)];
        shufArray.push(value)

        const idx = clonedArray.indexOf(value)
        clonedArray.splice(idx, 1);
    }
    return shufArray;
}
console.log(shuffleArray(["ola", "como", "e", 1, 10, "test"]))

const factorial = (number) => {
    if (number <= 1)
    {
        return 1
    }
    return number * factorial(number - 1)
}
console.log(factorial(5))

const average = (numberArray) => {
    var sum = numberArray.reduce((accumulator, currentValue) => {
        if (typeof(currentValue) === "number")
            return accumulator + currentValue
        else
            throw new Error ("Invalid item array")
    },0);
    return sum / numberArray.length
}
console.log(average([1,2,3,45,6]))