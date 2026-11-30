import { Link } from "react-router-dom";
function Navbar({user}){
    return(
        <nav style={{ 
            backgroundColor:"#222",
            padding:"15px",
            display:"flex",
            gap:"25px"


        }}>
            <Link to="/" style={{color:"white"}}> Home</Link>{"|"}
            <Link to="/login" style={{color:"white"}}>  Login</Link>{"|"}
            <Link to="/dashboard"style={{color:"white"}}>Dashboard</Link>
            <span style={{ color:"lightgreen",marginleft:"auto"}}>
                {user?'welcome,${user}':"Guest"}
            </span>
        </nav>
    );
}
export default Navbar;

