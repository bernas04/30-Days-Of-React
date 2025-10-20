class Animal {
    constructor(name, age, color, legs) {
        this.name = name
        this.age = age
        this.color = color
        this.legs = legs
    }

    // Getters
    get getName() {
        return this.name
    }

    get getAge() {
        return this.age
    }

    get getcolor() {
        return this.color
    }

    get getLegs() {
        return this.legs
    }

    // Setters
    set setName(name) {
        this.name = name
    }

    set setAge(age) {
        this.age = age
    }

    set setColor(color) {
        this.color = color
    }

    set setLegs(legs) {
        this.legs = legs
    }

    getAnimalDetails() {
        return `${this.name} is a ${this.age} year old ${this.color} animal, with ${this.legs} legs.`
    }
}

class Dog extends Animal {
    constructor(name, age, color, legs) {
        super(name, age, color, legs)
    }

    makeSound(){
        return "Auf Auf"
    }

    getAnimalDetails() {
        return `${this.name} is a ${this.age} year old ${this.color} dog, with ${this.legs} legs.`
    }
}

class Cat extends Animal {
    constructor(name, age, color, legs) {
        super(name, age, color, legs)
    }

    makeSound(){
        return "Miau Miau"
    }

    getAnimalDetails() {
        return `${this.name} is a ${this.age} year old ${this.color} cat, with ${this.legs} legs.`
    }
}

const animal = new Animal("Rino", 13, "grey", 4)
const dog = new Dog("Lucie", 13, "brown", 4)
const cat = new Cat("Riscas", 4, "white", 4)

console.log(animal.getAnimalDetails())
console.log(dog.getAnimalDetails())
console.log(cat.getAnimalDetails())
