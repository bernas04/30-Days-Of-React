const users = {
  Alex: {
    email: 'alex@alex.com',
    skills: ['HTML', 'CSS', 'JavaScript'],
    age: 20,
    isLoggedIn: false,
    points: 30
  },
  Asab: {
    email: 'asab@asab.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'Redux', 'MongoDB', 'Express', 'React', 'Node'],
    age: 25,
    isLoggedIn: false,
    points: 50
  },
  Brook: {
    email: 'daniel@daniel.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux'],
    age: 30,
    isLoggedIn: true,
    points: 50
  },
  Daniel: {
    email: 'daniel@alex.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'Python'],
    age: 20,
    isLoggedIn: false,
    points: 40
  },
  John: {
    email: 'john@john.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux', 'Node.js'],
    age: 20,
    isLoggedIn: true,
    points: 50
  },
  Thomas: {
    email: 'thomas@thomas.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    age: 20,
    isLoggedIn: false,
    points: 40
  },
  Paul: {
    email: 'paul@paul.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'MongoDB', 'Express', 'React', 'Node'],
    age: 20,
    isLoggedIn: false,
    points: 40
  }
}

const maxSkills = {
    name: "",
    number: ""
};

for (const user in users) {
    if (users[user].skills.length > maxSkills.number)
    {
        maxSkills.number = users[user].skills.length
        maxSkills.name = user
    }
}

console.log(`${maxSkills.name} with ${maxSkills.number} skills.`)

console.log(`There are ${Object.values(users).filter(user => user.isLoggedIn).length} logged in users.`)
console.log(`There are ${Object.values(users).filter(user => user.points >= 50).length} users having greater than equal to 50 points.`)
console.log(`${Object.entries(users).filter(([name, user]) => user.skills.includes('MongoDB') &&
    user.skills.includes('Express') &&
    user.skills.includes('React') &&
    user.skills.includes('Node')).map(([name]) => name)}`)


users["Bernardo"] = {}

console.log(Object.keys(users))
console.log(Object.values(users))

const countries = {
    Portugal: {
        capital: "Lisbon",
        population: 10000000,
        languages: "Portuguese"   
    },
    Spain: {
        capital: "Madrid",
        population: 30000000,
        languages: "Spanish"
    }
}