import React from 'react'
import { useNavigate } from 'react-router-dom';
import { socket } from '../sockets/socket';
// import { useContext } from 'react';
// import { AuthContext } from '../context/authContext';

const SignUp = (props) => {

  const { type = "signUp" } = props;
  let url="http://localhost:5000/signup"
  if(type == 'login'){
    url="http://localhost:5000/login"
  }

  // const { setUserName }=useContext(AuthContext)
  const navigate = useNavigate();
  const [data, setData] = React.useState({
    name: "",
    email: "",
    password: ""
  });

  const onSignup = async(e) => {
     e.preventDefault();
      try {

      const response = await fetch(
        url,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(data)
        }
      );

      const res = await response.json();
      if(res.success){

   localStorage.setItem("token", res.token);
  // setUserName(res.user.name)
  localStorage.setItem("userName", res.user.name);
   socket.auth = {
      token: res.token
   };

   socket.connect();

   navigate("/chat");
}

    } catch (error) {

      console.log(error);

    }
    // Handle sign up logic here
  }

  return (
    <>
    <form>
        <input 
          type="text" 
          placeholder='name' 
          value={data.name}
          onChange={(e) => setData({...data, name: e.target.value})}
        />
        <input 
          type="email" 
          placeholder='Email' 
          value={data.email}
          onChange={(e) => setData({...data, email: e.target.value})}
        />
        <input 
          type="password" 
          placeholder='Password' 
          value={data.password}
          onChange={(e) => setData({...data, password: e.target.value})}
        />
        <button type='submit' onClick={onSignup}>
          {type === "login" ? "Login" : "Sign Up"}
        </button>
    </form>
    </>
  )
}

export default SignUp