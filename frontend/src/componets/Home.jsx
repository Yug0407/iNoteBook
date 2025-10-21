import React from "react";
import Notes from "./Notes";
import AddNote from "./AddNote";
import { useLocation } from "react-router-dom";

const Home = () => {
    const location = useLocation();
    
    return (
        <div>
            <AddNote 
                initialTitle={new URLSearchParams(location.search).get('title')}
                initialDescription={new URLSearchParams(location.search).get('description')}
                initialTag={new URLSearchParams(location.search).get('tag')}
            />
            <hr />
            <div className="container my-3">
                <h2>Your Notes:</h2>
            <Notes/>
            </div>
        </div>
    )
}

export default Home