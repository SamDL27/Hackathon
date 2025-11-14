const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const pool = require("../utils/db")
const result = require("../utils/result")
const config = require("../utils/config")

const router = express.Router()

router.post('/register',async(req,res)=>{

    const {first_name,last_name,email,password,mobile,birth}=req.body
    console.log(req.body)
    const sql = `INSERT INTO users(first_name,last_name,email,password,mobile,birth) VALUES(?,?,?,?,?,?)`
    try{

        const hashPassword = await bcrypt.hash(password,config.saltRounds)
        pool.query(sql,[first_name,last_name,email,hashPassword,mobile,birth],(error,data)=>{
         
            res.send(result.createResult(error,data))

        })
    }catch(error){

        res.send(result.createResult(error))
    }

})

router.post('/login',async(req,res)=>{

    const {email,password} = req.body
    const sql = `SELECT * FROM users where email = ?`
    pool.query(sql,[email],async(error,data)=>{

        if(data != ''){

            const dbUser = data[0]
            const userValid = await bcrypt.compare(password,dbUser.password)
            if(userValid){

                const payload  = {

                    id: dbUser.id
                }

              const token = jwt.sign(payload,config.secret_key)
              const user = {

                token:token,
                name:dbUser.first_name,
                email:dbUser.email

              }

              console.log(token)

              res.send(result.createResult(user))
            }
            else res.send(result.createResult("Invalid Password"))
        }
        else res.send(result.createResult("Invalid Email"))
    })
})

 router.get('/profile', (req, res) => {
  const sql = `SELECT first_name, last_name, mobile, email FROM users WHERE user_id = ?`
  pool.query(sql, [req.headers.user_id], (error,data) => {
    res.send(result.createResult(data))
  })
})

router.put('/profile', (req, res) => {
  const { first_name, last_name, mobile } = req.body
  const sql = `UPDATE users SET first_name=?, last_name=?, mobile=? WHERE user_id = ?`
  pool.query(
    sql,
    [first_name, last_name, mobile, req.headers.user_id],
    (error, data) => {
      res.send(result.createResult(data))
    }
  )
})

/*router.put('/login/password',async(req,res)=>{

    const {email} = req.body
    const sql = `SELECT * from users where email = ?`
    pool.query(sql,[email],(error,data)=>{

        if(data!= ''){

            const dbuser = data[0]
            const pass = dbuser.password
            
        }
    })
})*/

module.exports = router




    
 
