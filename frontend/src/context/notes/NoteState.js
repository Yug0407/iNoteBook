import NoteContext from "./NoteContext";
import { useState } from "react";

const NoteState = (props) => {
    const host = "http://localhost:5000";

    const notesintially = []
    const [notes ,setNotes] = useState(notesintially);

    //Get All Nodes 
    const getNote = async(title,description,tag)=>{
        try{
        const response = await fetch(`${host}/api/notes/fetchallnotes`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "auth-token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjhlZDM5YjlhNTU1OTFmZTRiMjBjNjFmIn0sImlhdCI6MTc2MDM3NzQ3MX0.ofUOTJe3K6hgVd0YXjsDwEpk5fcwzCQm_1B4zWh301E"
            },
        });

        if (!response.ok) {
            throw new Error('Failed to fetch notes');
        }
        
        const json = await response.json();
        setNotes(json);
    }catch(error){
        console.log("Error fetching all notes : ", error);
    }
    }

    //ADD a Note 
    const addNote = async(title,description,tag) =>{
        try{
        
        const response = await fetch(`${host}/api/notes/addnote`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "auth-token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjhlZDM5YjlhNTU1OTFmZTRiMjBjNjFmIn0sImlhdCI6MTc2MDM3NzQ3MX0.ofUOTJe3K6hgVd0YXjsDwEpk5fcwzCQm_1B4zWh301E"
            },
            body: JSON.stringify({title,description,tag}),
        });
        
        const json = await response.json();

        console.log("Adding a new Blog");
    //     const note = {
    //     "_id": "68ea65d606d53fe5bfd5fc",
    //     "user": "68ed39b9a55591fe4b20c61f",
    //     "title": title,
    //     "description": description,
    //     "tag": tag,
    //     "__v": 0
    // } ;
        setNotes(notes.concat(json));
        console.log("Note added SuccessFully");
    }catch(err){
        console.log("Error adding Note : ", err);
    }}

    // Delete a Note 
    const deleteNote = async (id)=> {
        //API Call
        const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "auth-token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjhlZDM5YjlhNTU1OTFmZTRiMjBjNjFmIn0sImlhdCI6MTc2MDM3NzQ3MX0.ofUOTJe3K6hgVd0YXjsDwEpk5fcwzCQm_1B4zWh301E"
            },
        });

        // Logic For Deleting
        console.log("Deleteing Node "+id);
        const newNode = notes.filter((note)=>{return note._id !== id});
        setNotes(newNode);
    }
    //Edit a Note 
    const editNote = async (id,title,description,tag)=>{
        // Fetch API Call
        const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "auth-token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiNjhlZDM5YjlhNTU1OTFmZTRiMjBjNjFmIn0sImlhdCI6MTc2MDM3NzQ3MX0.ofUOTJe3K6hgVd0YXjsDwEpk5fcwzCQm_1B4zWh301E"
            },
            body: JSON.stringify({title,description,tag}),
        });
        
        const json = await response.json();

        //Logic to Update Data
        let newNotes = JSON.parse(JSON.stringify(notes));
        for(let index = 0;index<newNotes.length;index++){
            const element = newNotes[index];
            if(element._id === id){
                newNotes[index].title = title;
                newNotes[index].description = description;
                newNotes[index].tag = tag;
                break;
            }
        }
        console.log(newNotes)
        setNotes(newNotes);
    }



    return(
        <NoteContext.Provider value={{notes,getNote,addNote ,deleteNote ,editNote}} >
            {props.children}
        </NoteContext.Provider>
    )
}

export default NoteState;