import React from 'react'
import axios from "axios"
const Register = () => {
 

  const [register, setRegister] = React.useState({
    name:"",
    email:"",
    password:"",

  });

  const handleChange = (e) =>{
    // setRegister({
    //   name:document.getElementById("name").value,
    //   email:document.getElementById("email").value,
    //   password:document.getElementById("password").value,
    // })

    setRegister({
      ...register,
      [e.target.name]:e.target.value

    })


  }

  const handleSubmit = async(e) =>{
    e.preventDefault();

    console.log(register);

    try{
      const response = await axios.post("http://localhost:8080/auth/signup",register);
      console.log(response.data);

      alert("User added sucessfully");


      }catch(error){
        console.log(error)
      }
    }

  return (
    <>

     <h1> Register page</h1>

      <form onSubmit={handleSubmit}>

             <label>Name:</label>
            <input type="text" id="name" name="name" placeholder="Enter your name" value={register.name} onChange={handleChange}/>
             <br />
             <br />

            <label>Email:</label>
            <input type="email" id="email" name="email" placeholder="Enter your email" value={register.email}  onChange={handleChange}/>
             <br />
             <br />


            <label>Password:</label>
           <input type="password" id="password" name="password" placeholder="Enter your password" value={register.password} onChange={handleChange}/>
             <br />
             <br />
           {/* 
            <a onClick={redirectToRegister}>don't have an account</a> */}
           <button type="submit">Register</button>

        </form>
      
    </>
  )
}

export default Register