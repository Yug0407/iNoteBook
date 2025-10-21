const express = require("express");
const fetchUser = require("../middleWare/fetchUser.js");
const Notes = require("../models/Notes.js");
const { body, validationResult } = require('express-validator');

const router = express.Router();

// ROUTE 1 : Give Detial of All Notes of Logined Person , "/api/notes/fetchallnotes"
router.get('/fetchallnotes' , fetchUser, async (req,res) => {
    const notes = await Notes.find({user : req.user.id});
    if(!notes){
        return res.status(400).json({error : "No Notes Found , So Please Login First"});
    }
    res.status(200).json(notes);
})

// ROUTE 2 : Add note in Logined Person Account , "/api/notes/addnote"
router.post('/addnote' , fetchUser,[
    body('title','Enter a valid title').isLength({ min: 3 }),
    body('description','Description must be atleast 5 characters').isLength({ min: 5 }),
] , async (req, res) => {

    try {
    const {title,description,tag} = req.body;

    const validationErrors = validationResult(req);
    if(!validationErrors.isEmpty()){
        return res.status(400).json({error : validationErrors.array()});
    }

    const note = new Notes({
        title ,
        description,
        tag,
        user : req.user.id
    })
    await note.save()
    res.json(note);
    }catch(err){
        console.log(err.message);
        res.status(500).json({message : "Server Invalid" ,error : err.message});
    }
})

// ROUTE 3 : Update Note of Logined Person by Notes Id , "api/notes/updatenote/:id"
router.put('/updatenote/:id' , fetchUser ,[
    body('title' , 'Enter a valid title').isLength({min : 3}),
    body('description' , 'Description must be atleast 5 characters').isLength({min : 5}),
], async(req,res) => {
    try {
        const {title,description,tag} = req.body;

        const validationErrors = validationResult(req);
        if(!validationErrors.isEmpty()){
            return res.status(400).json({error : validationErrors.array()})};
        
        //Creating New note Object 
        const newNote = {};

        // Now checking one by one if any field is updated or not
        if(title){newNote.title = title};
        if(description){newNote.description = description};
        if(tag){newNote.tag = tag};
         
        // Find the note to be updated and update it
        let note = await Notes.findById(req.params.id);
        if(!note){
            return res.status(404).json({error : "Note not found"});
        }
        if(note.user.toString() !== req.user.id){
            return res.status(401).json({error : "Not Allowed"});
        }  

        const updateNote = await Notes.findByIdAndUpdate(req.params.id , {$set : newNote} , {new : true});
        res.json({updateNote});
    }catch(err){
        console.log(err.message);
        res.status(500).json({message : "Server Invalid", error : err.message});
    }
})

// ROUTE 4 : Delete Note of logined Person by ID , "/api/notes/deletenote/id"
router.delete('/deletenote/:id' , fetchUser , async (req,res) => {

    try{
        //Find the note and check 
        let note = await Notes.findById(req.params.id);
        if(!note){
            return res.status(404).json({error : "Note not found"});
        }
        //Allow deletation only if user owns this Note
        //note.user.toString() this give user id from database
        if(note.user.toString() !== req.user.id){
            return res.status(401).json({error : "Not Allowed"});
        }

        note = await Notes.findByIdAndDelete(req.params.id);
        res.json({"Success" : "Note has been deleted" , note : note});
    }catch(err){
        console.log(err.message);
        res.status(500).json({message : "Server Invalid", error : err.message});
    }
})

module.exports = router;