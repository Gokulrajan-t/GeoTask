import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Login.css";
import { login } from "../services/authService";

function Login() {

const navigate = useNavigate();

const [form,setForm]=useState({

email:"",

password:""

});

const handleChange=(e)=>{

setForm({

...form,

[e.target.name]:e.target.value

});

};

const handleSubmit=async(e)=>{

e.preventDefault();

try{

const data=await login(form);

localStorage.setItem("token",data.token);

localStorage.setItem("user",JSON.stringify(data));

alert("Login Successful");

navigate("/dashboard");

}catch(err){

alert(

err.response?.data?.message||

"Login Failed"

);

}

};

return(

<div className="container">

<div className="login-box">

<h2>Login</h2>

<form onSubmit={handleSubmit}>

<input

type="email"

name="email"

placeholder="Enter Email"

value={form.email}

onChange={handleChange}

required

/>

<input

type="password"

name="password"

placeholder="Enter Password"

value={form.password}

onChange={handleChange}

required

/>

<button>

Login

</button>

</form>

<p>

Don't have an account?

<Link to="/register">

 Register

</Link>

</p>

</div>

</div>

);

}

export default Login;