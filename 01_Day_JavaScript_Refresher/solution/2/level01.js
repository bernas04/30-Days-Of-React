const fullName = (firstName, lastName) => `${firstName} ${lastName}`;
const addNumbers = (firstNumber, secondNumber) => firstNumber + secondNumber;
const areaOfCircle = (r) => Math.PI * r * r;
const convertCelciusToFahrenheit = (oC) => (oC * 9) / 5 + 32
const bmi = (weight, height) => {
    const calculatedBmi = weight / (height * height)
    
    switch(true) {
        case calculatedBmi < 18.5:
            return "Underweight";
        case 18.5 <= calculatedBmi < 25:
            return "Normal weight"
        case 25 <= calculatedBmi < 29.9:
            return "Overweight"
        case calculatedBmi >= 30:
            return "Obese"
    }
}
const checkSeason = (month) => {
    const seasonMonth = {
        "Winter": ["january", "february", "march"], 
        "Autumn": ["october", "november", "december"], 
        "Spring": ["april", "may", "june"], 
        "Summer": ["july", "august", "september"]
    }
    return Object.keys(seasonMonth).find(key => seasonMonth[key].includes(month))
}

console.log(fullName("Bernardo", "Farias"))
console.log(addNumbers(10, 20))
console.log(areaOfCircle(4))
console.log(convertCelciusToFahrenheit(35))
console.log(bmi(75, 1.9))
console.log(checkSeason("august"));