const jwt = require('jsonwebtoken');
const JWT_SECRET = "YugIsVery@#Good";

const fetchUser = (req,res,next) => {
    //get User from the jwt token and add id to req object 
    const token = req.header('auth-token');

    console.log('Headers received:', req.headers);
    console.log('Token received:', token);
    if(!token){
        return res.status(401).send({error : 'Please authenticate using valid token , Token not found'});
    }
    try{
        const data = jwt.verify(token,JWT_SECRET);
        req.user = data.user;
        next();
    }catch(error){
        console.log(error);
        return res.status(401).send({error : 'Please authenticate using valid token'});
    }
}

module.exports = fetchUser ;