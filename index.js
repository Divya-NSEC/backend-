 require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World! i am divya rana')
})

app.get('/about', (req, res) => {
    res.send('<h1>hii my name is divya rana</h1>')
})

app.get('/contact', (req, res) => {
    res.send('you can contact me on divyarana123@gmail.com')
})

app.listen( process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
