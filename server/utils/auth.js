const jwt = require("jsonwebtoken")
const result = require('./result')
const config = require('./config')

function myAuth(req,res,next){

    const AllowedUrls = ['/user/register','/userl/login']

    const url = req.url

    if(AllowedUrls.includes(url)){

        next()
    }
    else {

        const bearerToken = req.headers.authorization

        if(bearerToken){

            const token = bearerToken.split("")[1]
            try{

                const payload = jwt.verify(token,config.secret_key)
                req.id = payload.id
                next()
            }
            catch(error){
                res.send(result.createResult('Token is Invalid'))
            }
        }
        else
            res.send(result.createResult('Token is missing'))
    }

}

module.exports = myAuth