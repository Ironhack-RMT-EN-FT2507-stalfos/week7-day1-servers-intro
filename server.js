try {
  process.loadEnvFile() // make .env variables available for our server on a global state
} catch (error) {
  console.warn("No .env file detected, using default variables")
}


const express = require('express') // importing the express package
const app = express() // creating the server object

app.use( express.static("public") ) // configuration so express knows where the static files are (img, css, js, etc...)

// configuration of the server
const morgan = require("morgan")
app.use( morgan("dev") )

let data = [
  {
    id: "abc",
    title: "dune",
    author: "Frank Herbert"
  },
  {
    id: "def",
    title: "lord of the rings",
    author: "Tolkien"
  },
  {
    id: "ghi",
    title: "harry potter",
    author: "JK Rowling"
  },
]

app.use((req, res, next) => {
  // this means that this middleware function will be executed before doing into the particular route that the client is trying to access
  console.log("executing the middleware")

  // - Authentication 
  // - Recording user behaviour
  // - error handling

  // we can pass extra information to the route
  req.aditionalInfo = "some additional info passed to the route from the middleware"

  // EXAMPLE:
  // if (userInfo.isLoggedIn) {
  //   req.user = userInfo
  // } else {
  //   req.user = null
  // }

  next() // continue finding the route that matches the request URL and process that
})

// a single route
app.get('/', (req, res) => {
  res.send('Hola Mundo!')
})

// different route
app.get("/potato", (req, res) => {
  console.log(req.aditionalInfo)
  res.send("Here is a potato")
})

app.get("/books", (req, res) => {
  res.json(data) // converts the data into json for sending it throughout the internet
})

// "/books/random" send a random book to the user
app.get("/books/random", (req, res) => {

  let randomBook = data[Math.floor(Math.random() * data.length)]
  res.json(randomBook)

})

// routes for handling html files
app.get("/home", (req, res) => {
  console.log(__dirname)
  res.sendFile(__dirname + "/views/homePage.html")
})

const port = process.env.PORT
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})