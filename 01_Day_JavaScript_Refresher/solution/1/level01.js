const dog = {
    name: "Lucie",
    legs: 4,
    color: "brown",
    age: 14,
    bark: function() {
        return "woof woof"
    }
}

dog.breed = "German Shepherd"
dog.getDogInfo = function() {
    return `${this.age} year old ${this.name} dog, with ${this.legs} ${this.color} legs and ${this.bark()}`
}

console.log(dog.getDogInfo())
