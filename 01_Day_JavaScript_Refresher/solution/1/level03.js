import {db_users, products} from "./common.js";

const personAccount = {
    firstName: "Emily", 
    lastName: "Cooper",
    incomes: [
        {
            incomeValue: 10000,
            description: "Salary"
        }
    ],
    expenses: [
        {
            expenseValue: 10000,
            description: "Salary"
        }
    ],

    totalIncome: function() {
        return this.incomes.reduce((sum, income) => sum + income.incomeValue, 0);
    }, 

    totalExpense: function() {
        return this.expenses.reduce((sum, outcome) => sum + outcome.expenseValue, 0);
    },

    accountInfo: function() {
        return `Account information for ${this.firstName} ${this.lastName}`;
    },

    addIncome: function(income, description) {
        this.incomes.push({incomeValue: income, description: description})
    },

    addExpense: function(expense, description) {
        this.expenses.push({expenseValue: expense, description: description})
    },

    accountBalance: function() {
        return this.totalIncome() - this.totalExpense();
    }
}

function signUp(username, email, password) {
    if (db_users.some(user => user.email == email)) {
        throw new Error(`This email already exists.`)
    }

    if (db_users.some(user => user.username == username)) {
        throw new Error(`This username already exists.`)
    }

    const now = new Date();
    const options = {
    month: '2-digit',
    day: '2-digit',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
    };
    const formatted = now.toLocaleString('en-US', options);

    db_users.push({
        _id: (Math.random() + 1).toString(36).substring(6),
        username: username,
        email: email,
        password: password,
        createdAt: formatted,
        isLoggedIn: false,
    })
}

console.log(signUp("bernas04", "bernardo@amazon.com", "123123123"))

function signIn(email, password) {
    const user = db_users.find((user) => user.email == email)
    if (user === undefined) {
        throw new Error(`Invalid email.`)
    }
    if (user.password !== password) {
        throw new Error(`Invalid password.`)
    }
    user.isLoggedIn = true
}

console.log(signIn("bernardo@amazon.com", "123123123"))
console.log(db_users)

function rateProduct(email, product_name, rating) {
    const user = db_users.find((user) => user.email == email)
    const current_product = products.find((product) => product.name == product_name)

    current_product.ratings.push({userId: user._id, rate: rating})
}
console.log(rateProduct("bernardo@amazon.com", "Laptop", 10))
console.log(products)

function averageRating(product_name) {
    const current_product = products.find((product) => product.name == product_name)
    return current_product.ratings.reduce((sum, expense) => sum + expense.rate, 0) / current_product.ratings.length;
}

console.log(averageRating("mobile phone"))

function likeProduct(email, product_name) {
    const user = db_users.find((user) => user.email == email)
    const current_product = products.find((product) => product.name == product_name)

    if (current_product.likes.includes(user._id)) {
        const idx = current_product.likes.indexOf(user._id)
        current_product.likes.splice(idx, 1);
    }
    else {
        current_product.likes.push(user._id)
    }
}

likeProduct("bernardo@amazon.com", "Laptop")
console.log(products)
likeProduct("bernardo@amazon.com", "Laptop")
console.log(products)