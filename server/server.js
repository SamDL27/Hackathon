const express = require('express');
const cors = require('cors');
const app = express()
const myAuth = require('./utils/auth')
const userRouter = require('./routes/user')
const movieRouter = require('./routes/movie')
const reviewRouter = require('./routes/review')

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))





//app.use(myAuth)
app.use('/user',userRouter)
app.use('/movies',movieRouter)
app.use('/review',reviewRouter)
app.listen(4000,'localhost',()=>{

    console.log("Server started at port 4000")
})