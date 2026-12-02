import {useState}from"react";
import { BrowserRouter,Routes,Route ,Navigate} from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/Home";
import Login from "./pages/login";
import Dashboard from"./pages/d";
import Timer from"./components/Timer";
import Video from"./components/Video";
import Chat from"./components/Chat";
function App() {
 const[user,setUser]=useState("");
   function handleLogin(username) {
    setUser(username);
  }

  function handleLogout() {
    setUser("");
  }


  return (
    <BrowserRouter>
    <Navbar user={user} />
    <Routes>
       <Route
          path="/"
          element={<Home appName="My React Website" />}
        />

        <Route
          path="/login"
          element={
            user ? <Navigate to="/d" /> :
            <Login onLogin={handleLogin} />
          }
        />

        <Route
          path="/d"
          element={
            user ?
            <Dashboard
              user={user}
              onLogout={handleLogout}
            /> :
            <Navigate to="/login" />
          }
        />
        <Route path="/timer" element={<Timer />} />

        <Route path="/video" element={<Video />} />

        <Route path="/chat" element={<Chat />} />

    </Routes>
    </BrowserRouter>
   
        
  );
}

export default App;

