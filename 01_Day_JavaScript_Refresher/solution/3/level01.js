const getPersonInfo = (obj) => {
    const {firstName, lastName, age, country, job, skills, languages: [am, eng, fin]} = obj

    return `${firstName} ${lastName} lives in ${country}. He is ${age} years old. He is an ${job}. He teaches ${skills.join(", ")}. He speaks ${am}, ${eng} and a little bit of ${fin}.`
}

console.log(getPersonInfo({
  firstName: 'Asabeneh',
  lastName: 'Yetayeh',
  age: 250,
  country: 'Finland',
  job: 'Instructor and Developer',
  skills: [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Redux',
    'Node',
    'MongoDB',
    'Python',
    'D3.js',
  ],
  languages: ['Amharic', 'English', 'Suomi(Finnish)'],
}))

// Exercise 1:
//      Print the price of each product using forEach
const products = [
  { product: 'banana', price: 3 },
  { product: 'mango', price: 6 },
  { product: 'potato', price: ' ' },
  { product: 'avocado', price: 8 },
  { product: 'coffee', price: 10 },
  { product: 'tea', price: '' },
]

products.forEach((prod) => console.log(prod.price))

// Exercise 2:
//      Print the product items as follows using forEach
products.forEach((prod) => {
    console.log(`The price of ${prod.product} is ${typeof prod.price === "number" ? prod.price + " euros." : "unknown."}`)
})

// Exercise 3:
//      Calculate the sum of all the prices using forEach
let sum = 0;
products.forEach((prod) => {
    if (typeof prod.price === "number")
    {
        sum += prod.price
    }
})
console.log(sum);

// Exercise 4:
//      Create an array of prices using map and store it in a variable prices
const prices = products.map((prod) => prod.price)
console.log(prices)

// Exercise 5:
//      Filter products with prices
const productsWithPrices = products.filter((prod) => typeof prod.price === "number")
console.log(productsWithPrices)

// Exercise 6:
//      Use method chaining to get the sum of the prices(map, filter, reduce)
const totalSum = products.map((prod) => prod.price).filter((value) => typeof value === "number").reduce((curr, val) => curr + val)
console.log(totalSum)

// Exercise 7:
//      Calculate the sum of all the prices using reduce only
const totalReduce = products.reduce((prev, current) => {
    if (typeof current.price === "number") {
        return prev + current.price
    }
    return prev
}, 0)
console.log("Total reduce " + totalReduce)

// Exercise 8:
//      Find the first product which doesn't have a price value
const firstProdWithNoPrice = products.find((prod) => typeof prod.price !== "number")
console.log(firstProdWithNoPrice)

// Exercise 9:
//      Find the index of the first product which does not have price value
const idx = products.findIndex((prod) => typeof prod.price !== "number")
console.log(idx)

// Exercise 10:
//      Check if some products do not have a price value
const prodNoPrice = products.some((prod) => typeof prod.price !== "number")
console.log(prodNoPrice)

// Exercise 11:
//      Check if all the products have price value
const allProdsPrice = products.every((prod) => typeof prod.price === "number")
console.log("All products have price? " + allProdsPrice)