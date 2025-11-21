import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Cookies from "universal-cookie";
import { useNavigate } from 'react-router-dom';

const ViewUsers = () => {

  const cookies = new Cookies();

  const [users, setUsers] = useState([]);

  const navigate = useNavigate();

  const fetchAllUsers = async () =>{

    const token = cookies.get("token");

    const baseURL = "http://localhost:8080/getUsers";
  
      try{
        const response = await  axios.get(baseURL,{
          headers:{
            'Authorization' : `Bearer ${token}`
          }

        });
        console.log(response.data);

        if(Array.isArray(response.data)){
          setUsers(response.data);
        }else{
          console.log("not valid fromat");
        }

      }catch(error){
        navigate("/login");
        console.log(error);
      }
  }

 
  useEffect(() => {
     fetchAllUsers();
  },[])

  return (
     
    <>
      <h1>View Users</h1>

      <div>
        {users.length > 0 ?(
           <ul>
             {users.map((user)=> (
              <>
                <li key={user.id}>
                  Name: {user.name} ,Email : {user.email}
                    
                </li>
              </>
                
             ))}
             

           </ul>

        ):
        (
          <p>No users found</p>
        )}
       

      </div>
    </>

  )
}

export default ViewUsers;