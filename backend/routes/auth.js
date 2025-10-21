const express = require("express");
const router = express.Router();
const User = require("../models/User.js");
const { body, validationResult } = require('express-validator');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const fetchUser = require("../middleWare/fetchUser.js");

const JWT_SECRET = "YugIsVery@#Good";

// ROUTE 1 : For creating a new user 

router.post('/createuser',[
    body('name').isLength({ min: 3 }).withMessage("Name must be at least 3 characters"),
    body("email").isEmail().withMessage("Invalid email"),
    body("password").isLength({ min: 5 }).withMessage("Password must be at least 5 characters")
] , async (req,res) => {
    
    // console.log('Create user route hit');
    // console.log('Request body:', req.body);

    try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    //checking for unique email 
    let user =  await User.findOne({email : req.body.email});
    if(user){
        return res.status(500).json({error : "Sorry this email already exist"});
    }

    const salt = await bcrypt.genSalt(10);
    const secPass = await bcrypt.hash(req.body.password , salt);

    user = await User.create({
        name : req.body.name,
        email : req.body.email,
        password : secPass
    });
        await user.save();

        const data = {
            user : {
                id : user.id
            }
        }
        const authToken = jwt.sign(data , JWT_SECRET);

        res.json({authToken});
    }catch(err){
        console.log(err.message);
        res.status(500).json({message : "Server Invalid" ,error : err.message});
    }
})

// ROUTE 2 : Login route for already exist user 

router.post('/login' ,[
    body('email').isEmail().withMessage("Invalid Email"),
    body('password').exists().withMessage("Please enter valid Password")
], async (req,res) => {
    const errors = validationResult(req);
    
    // console.log('Create user route hit');
    // console.log('Request body:', req.body);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    
    try{
    const {email,password} = req.body;

    const user = await User.findOne({email});
    if(!user){
        return res.status(400).json({error : 'User does not found'});
    }

    const passwordCompare = await bcrypt.compare(password,user.password);
    if(!passwordCompare){
        return res.status(400).json({error : "Please Enter Valid Password"});
    }

    const data = {
        user :{
            id : user.id,
        }
    }
    const authToken = jwt.sign(data , JWT_SECRET);

        res.json({authToken});
    }catch(err){
        console.log(err.message);
        res.status(500).json({message : "Server Invalid" ,error : err.message});
    }  
} )

// ROUTE 3 : to get user id and it's Info
router.post('/getuser',fetchUser, async (req,res) =>{
    try{
        const userId = req.user.id;
        const user = await User.findById(userId).select("-password");
        if(!user){
            return res.status(404).json({error : "User not found"});
        }
        res.json(user);
        
    }catch(err){
        console.log(err.message);
        res.status(500).json({message : "Server Invalid" ,error : err.message});
    }
})

module.exports = router;