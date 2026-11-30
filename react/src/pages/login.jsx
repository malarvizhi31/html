import {useState} from"react";
import{useNavigate}from "react-router-dom";

function Login({onLogin}){
   
        const [name,setName]=useState("");
        const[password,setPassword]=useState("");
        const[error,setError]=useState("");
        const navigate=useNavigate();
        function handleSubmit(e)
        {
            e.preventDefault();
            if(name.trim()===""||password.trim()===""){
                setError("please enter al details");
                return;
            }
            if(password.length<4){
                setError("pasword must contain atleast 4 characters");
                return;
            }
                setError("");
                onLogin(name);
                navigate("/dashboard");
        }

            return (             
                <div style={{padding:"30px"}}>

                 <h1>Login page</h1>
                 <form onSubmit={handleSubmit}>
                    <input type="text" placeholder="enter name"
                    value={name}
                    onChange={(e)=>setName(e.target.value)}/>
                    <br/>
                    <input  type="password" placeholder="Enter password" 
                      value={password}
                       onChange={(e) => setPassword(e.target.value)}/>
                
                 <br />
                 <button type="submit">
                    Login 
                 </button>
                 </form>
                 {error&& <p style={{color:"red"}}>{error}</p>}
                 </div>
           );
        }
  
export default Login;

