import { useNavigate  } from 'react-router-dom';
import { useState } from 'react'
import React from 'react'

const Login = (props) => {

    const [formData, setFormData] = useState({email : "", password : ""});
    let navigate  = useNavigate();

    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            
            // Use HTTP instead of HTTPS for local development
            const response = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({email : formData.email , password : formData.password})
            })

            const json = await response.json();
            console.log(json);
            setFormData({email : "", password : ""});   
            
            if (response.ok) {
                console.log("Login successful!");
                props.showAlert("Login successful!", "success");
                navigate("/");
                // Save the authentication token
                if (json.authToken || json.token) {
                    localStorage.setItem('token', json.authToken || json.token);
                    console.log("Token saved successfully");
                }
            } else {
                props.showAlert(json.message || json.error, "danger");
                console.log("Login failed:", json.message || json.error);
            }
            
        } catch (error) {
            props.showAlert("Something went wrong", "danger");
            console.log("Error In Logging : ", error);
        }
    }

    const onChange = (e)=> {
        setFormData({...formData, [e.target.id] : e.target.value});
    }
    
    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <h2 className="text-center mb-4">Login</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email address</label>
                            <input 
                                type="email" 
                                className="form-control" 
                                id="email" 
                                value={formData.email} 
                                onChange={onChange}  
                                aria-describedby="emailHelp"
                                required
                            />
                            <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">Password</label>
                            <input 
                                type="password" 
                                className="form-control" 
                                id="password" 
                                value={formData.password} 
                                onChange={onChange}
                                required
                                minLength={5}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary w-100">Login</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login