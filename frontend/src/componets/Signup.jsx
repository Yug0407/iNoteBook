import { useNavigate } from 'react-router-dom'
import React, { useState } from 'react'


const Signup = (props) => {
    const [formData, setFormData] = React.useState({
        name : "",
        email : "",
        password : "",
        cpassword : ""
    })
    const [loading , setLoading] = useState(false);
    let navigate  = useNavigate();


const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            setLoading(true);
            
            if(formData.password !== formData.cpassword){
                props.showAlert("Password And Confirm Password Must be Same", "danger")
                setLoading(false);
                return;
            }

            // Use HTTP instead of HTTPS for local development
            const response = await fetch("http://localhost:5000/api/auth/createuser", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({name: formData.name, email : formData.email , password : formData.password})
            })

            const json = await response.json();
            console.log(json);
            setFormData({email : "", password : ""});   
            
            if (response.ok) {
                console.log("SignUp successful!");
                props.showAlert("Account Created Successfully", "success");
                navigate("/");
                // Save the authentication token
                if (json.authToken || json.token) {
                    localStorage.setItem('token', json.authToken || json.token);
                    console.log("Token saved successfully");
                }
            } else {
                props.showAlert(json.message || json.error, "danger");
                console.log("SignUp failed:", json.message || json.error);
            }
            
        } catch (error) {
            console.log("Error In Signuping : ", error);
            props.showAlert("Something went wrong", "danger");
        }finally{
            setLoading(false);
            setFormData({name : "", email : "", password : "", cpassword : ""})
        }
    }

    const onChange = (e)=> {
        setFormData({...formData, [e.target.name] : e.target.value});
    }

  return (
    <div className='container'>
       <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Full Name</label>
            <input type="text" className="form-control" onChange={onChange} id="name" name='name' aria-describedby="emailHelp" required/>
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input type="email" className="form-control" onChange={onChange} id="email" name='email' aria-describedby="emailHelp" required/>
            <div onChange={onChange} id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" className="form-control" onChange={onChange} id="password" name='password' required minLength={5} />
          </div>
          <div className="mb-3">
            <label htmlFor="cpassword" className="form-label">Confirm Password</label>
            <input type="password" className="form-control" onChange={onChange} id="cpassword" name='cpassword' disabled= {formData.password.length<5} />
          </div>
          <button type="submit" className="btn btn-primary" disabled= {formData.password.length<5}>{loading ? 'Creating Account ..' : 'Sign Up'}</button>
        </form>
    </div>
  )
}

export default Signup
