const express = require('express')
const pool = require("../utils/db")
const result = require("../utils/result")

const router = express.Router()

router.post('/add',async(req,res)=>{

    const {movie_id,review,rating,user_id} = req.body
     const sql = `INSERT INTO reviews(movie_id,review,rating,user_ID,modified) VALUES(?,?,?,?,NOW())`
        try{

        pool.query(sql,[movie_id,review,rating,user_id],(error,data)=>{
         
            res.send(result.createResult(error,data))

        })
    }catch(error){

        res.send(result.createResult(error))
    }

})

router.get('/edit', (req, res) => {
  const sql = `SELECT * FROM reviews WHERE review_id = ?`
  pool.query(sql, [req.headers.review_id], (error,data) => {
    res.send(result.createResult(data))
  })
})
router.put('/edit', (req, res) => {
  const { review,rating } = req.body
  const sql = `UPDATE reviews SET review=?, rating=?, modified=NOW() WHERE review_id = ?`
  pool.query(
    sql,
    [ review,rating, req.headers.review_id],
    (error, data) => {
      res.send(result.createResult(error,data))
    }
  )
})

module.exports = router