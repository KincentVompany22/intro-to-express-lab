// Importing Express

const express = require('express')

const app = express()

// Routes

// Test Route

app.get("/", (req, res) => {
    res.send("Testing Route")
})

// Route 1

app.get("/greetings/:name", (req, res) => {
    console.log(req.params.name)
    res.send(`Hello there, ${req.params.name}!`)
})

// Route 2

app.get("/roll/:number", (req, res) => {

    let num = parseInt(req.params.number) // found that req.params.number will always return a string
    let roll = Math.floor(Math.random() * num)

    if (isNaN(num)) { // if num is not a number
        return res.send("You must specify a number.")
    } else {
        return res.send(`You rolled a ${roll}`)
        
    }
})

// Route 3

  const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

app.get("/collectibles/:index", (req, res) => {

    let item = req.params.index
    let stock = collectibles.length
    
    if (item > stock) {
        res.send ("This item is not yet in stock. Check back soon!")
    } else {
        res.send(`So, you want the ${collectibles[item].name}? For $${collectibles[item].price}, it can be yours!`)
    }
})

// Route 4

  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];
/*
 const shoeList = shoes.filter((shoe) => {
        return shoe.price >= 60 && shoe.price <= 400 && shoe.type === "sneaker"
    })
        console.log(shoeList) // just checking that filter method was working
*/

app.get("/shoes", (req, res) => {
    
    let minPrice = parseInt(req.query["min-price"]) // keys with hyphens must be accessed with bracket notation
    let maxPrice = parseInt(req.query["max-price"])
    let type = req.query.type
    // res.send(`${minPrice}, ${maxPrice}, ${type}`) // checking values are returning properly in browser

    let shoeList = shoes

    if (minPrice) { // if there is a min-price parameter, then filter shoeList (which starts as the shoes array) for all items greater than min-price
        shoeList = shoeList.filter((shoe) => { 
           return shoe.price >= minPrice
        })
    }
    if (maxPrice) { // if there is a max-price paramater, then filter the existing shoeList (which was already iterated in the minPrice filter above) for all items lower than max-price
        shoeList = shoeList.filter((shoe) => { 
           return shoe.price <= maxPrice
        })
    }
    if (type) { // Lastly, if there is a type, then filter the shoeList for the type (accounting for the shoeList that has already been filtered twice before)
        shoeList = shoeList.filter((shoe) => {
           return shoe.type = type
        })
    }
     res.send(shoeList) 
})


// More complicated version - initial attempt below

    /*
    const shoeList = shoes.filter((shoe) => { // I must have overcomplicated this
        if (minPrice && maxPrice && type) {
            return shoe.price >= minPrice && shoe.price <= maxPrice && shoe.type === type
        }
        if (!minPrice && maxPrice && type) {
            return shoe.price <= maxPrice && shoe.type === type
        }
        if (minPrice && !maxPrice && type) {
            return shoe.price >= minPrice && shoe.type === type
        }
        if (minPrice && maxPrice && !type) {
            return shoe.price >= minPrice && shoe.price <= maxPrice
        }   
        if (!minPrice && !maxPrice && type) {
            return shoe.type === type
        }   
        if (!minPrice && maxPrice && !type) {
            return shoe.price <= maxPrice 
        }
        if (minPrice && !maxPrice && !type) {
            return shoe.price >= minPrice
        }
        if (!minPrice && !maxPrice && !type) {
            return shoes
        }
    })
    res.send(shoeList) 
})
    */
    
    
      
// Listener

app.listen(3000, () => {
    console.log("Port 3000 Test")
})