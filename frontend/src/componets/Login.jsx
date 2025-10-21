import { useState } from 'react'
import React from 'react'

const Login = () => {

    const [formData, setFormData] = useState({email : "", password : ""});

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            const response = await fetch("https://localhost:5000/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({email : formData.email , password : formData.password})
            })

            const json = await response.json();
            console.log(json);
            
            if (response.ok) {
            console.log("Login successful!");
            // Handle success (save token, redirect, etc.)
        } else {
            console.log("Login failed:", json.message);
        }
            
        } catch (error) {
            console.log("Error In Logging : ", error);
        }
    }

    const onChange = (e)=> {
        setFormData({...formData, [e.target.id] : e.target.value});
    }
    
  return (
    <div>
        <form onSubmit={handleSubmit}>
        <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input type="email" className="form-control" id="email" value={formData.email} onChange={onChange}  aria-describedby="emailHelp"/>
            <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
        </div>
        <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" className="form-control" id="password" value={formData.password} onChange={onChange}/>
        </div>
 
        <button type="submit" className="btn btn-primary">Submit</button>
        </form>
    </div>
  )
}

export default Login
