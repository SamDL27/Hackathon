const express = require('express');
const cors = require('cors');
const app = express()
const myAuth = require('./utils/auth')
const userRouter = require('./routes/user')

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))





//app.use(myAuth)
app.use('/user',userRouter)
app.listen(4000,'localhost',()=>{

    console.log("Server started at port 4000")
})