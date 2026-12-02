// import {useState,useEffect} from "react";
// function Timer(){
//     const[count,setCount]=useState(0);
//     useEffect(()=>{
//         const timmer=setInterval(()=>{
//             setCount(prev=>prev+1);
//         },1000);
//         return ()=>{
//             clearInterval(timer);
//             console.log("timer stopped");
//         };
//     },[]);
//     return <h1>Timer:{count}</h1>;
// }
// export default Timer;
function Timer() {
  return <h1>Timer Page Working!</h1>;
}

export default Timer;