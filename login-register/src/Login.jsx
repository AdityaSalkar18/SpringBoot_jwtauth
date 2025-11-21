import React, {   useState } from 'react'
import axios from 'axios'

import Cookies from 'universal-cookie';
import { useNavigate } from 'react-router-dom';

const Login = () => {

    const [password, setPasswordValue] = useState("");
    const [userId, setUserIdValue] = useState("");

    const cookies = new Cookies();

    const navigate = useNavigate();

    const setPassword = (e) => {
        setPasswordValue(e.target.value);


    }

    const setUserId = (e) => {
        setUserIdValue(e.target.value);

    }

    const handleSubmit = async (e) =>{
      //prevent default
      e.preventDefault();
       
      //api call
      // console.log("this is our data " + userId +" "+ password)

      //create an object with userId and password for passing the api

      const data = {
        "email" : userId,
        "password": password
      }

      try{
        const response = await axios.post("http://localhost:8080/auth/login",data);

          console.log("this is our data " + response.data)

        if(!response.data){
          alert("Invalid User Id or Password");
        }else{
          const token = response.data.token;
          cookies.set("token",token);
          alert("Login successfully");

          navigate("/users");
        }

      }catch(error){
        console.error(error);
      }
      




    }

    const redirectToRegister = () =>{
        window.location.href = "/register";
    }
  return (
    <>
    <h1> Login page</h1>

    <div className="container">
        <form onSubmit={handleSubmit}>

            <label>User ID:</label>
            <input type="email" placeholder="Enter your user id"  value={userId} onChange={setUserId}/>
             <br />
             <br />


            <label>Password:</label>
           <input type="password" placeholder="Enter your password" value={password} onChange={setPassword}/>
             <br />
             <br />

            <a onClick={redirectToRegister}>don't have an account</a>
           <button type="submit">Login</button>

        </form>

    </div>
   
    </>
  )
}

export default Login