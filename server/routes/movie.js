const express = require('express')
const pool = require("../utils/db")
const result = require("../utils/result")

const router = express.Router()

router.get('/show',(req,res)=>{

    const sql = `SELECT * FROM movies`
    pool.query(sql,(error,data)=>{

        res.send(result.createResult(data))
    })
})



module.exports = router



