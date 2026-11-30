import {useState}from"react";
import { BrowserRouter,Routes,Route ,Navigate} from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/Home";
import Login from "./pages/login";
import Dashboard from"./pages/d";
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

    </Routes>
    </BrowserRouter>
        
  );
}

export default App;

