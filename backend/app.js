const express = require('express');
const {connectDB} = require('./db/db');
const routes = require('./routes/router');//movie router
const userRouter = require('./routes/userRouter');//user router
const cors = require('cors');

const app = express()
connectDB()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))


app.use('/user',userRouter)
app.use('/movie',routes)


app.listen(4000, () => {
    console.log('running....');

})