
import {useState} from"react";
function Home({appName}){
    const [count,setCount]=useState(0);
return(
    <div style={{padding:"30px"}}>
        <h1>Welcome to {appName}</h1>
        <p>This is home page</p>
        <p>Explore our website by using navigation menu</p>
        <h2>counter:{count}</h2>
        <button onClick={()=>setCount(count+1)}>
            Increase
        </button>

        <button onClick={()=>setCount(0)}>
            Reset
        </button>
    </div>
);
}
export default Home;
