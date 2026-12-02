// import { Link } from "react-router-dom";
// function Navbar({user}){
//     return(
//         <nav style={{ 
//             backgroundColor:"#222",
//             padding:"15px",
//             display:"flex",
//             gap:"25px"


//         }}>
//             <Link to="/" style={{color:"white"}}> Home</Link>{"|"}
//             <Link to="/login" style={{color:"white"}}>  Login</Link>{"|"}
//             <Link to="/dashboard"style={{color:"white"}}>Dashboard</Link>
//             <Link to="/timer" style={{color:"white"}}>Timer</Link>
//              <Link to="/Chat" style={{color:"white"}}>Chat</Link>
//             <Link to="/Video" style={{color:"white"}}>Video</Link>
//             <span style={{ color:"lightgreen",marginleft:"auto"}}>
//                 {user?'welcome,${user}':"Guest"}
//             </span>
//         </nav>
//     );
// }
// export default Navbar;
import { Link } from "react-router-dom";

function Navbar({ user }) {
  return (
    <nav>
      <Link to="/">Home</Link>
      {" | "}
      <Link to="/login">Login</Link>
      {" | "}
      <Link to="/d">Dashboard</Link>
      {" | "}
      <Link to="/timer">Timer</Link>
      {" | "}
      <Link to="/video">Video</Link>
      {" | "}
      <Link to="/chat">Chat</Link>
    </nav>
  );
}

export default Navbar;
