import {useEffect,useRef}from "react";
function Video(){
    const videoRef=useRef(null);
    useEffect(()=>{
        return ()=>{
            videoRef.current?.pause();
            console.log("video stopped");
        };
    },[]);
    return (
        <video 
        ref={videoRef}
        controls width="300"
        src="/video.mp4"/>
    );
}
export default Video;