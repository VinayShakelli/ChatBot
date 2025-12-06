import { Route, Routes } from "react-router-dom";
import Header from "./components/header";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Chat from "./pages/Chat";
import Signup from "./pages/Signup";
import NotFound from "./pages/NotFound";
import { useAuth } from "./context/AuthContext";

function App() {
  const auth = useAuth();

  return <main>
    <Header />
    <Routes>
      <Route path = "/" element = {<Home/>} />
      <Route path = "/login" element = {<Login/>} />
      {auth?.isLoggedIn && auth.user && (
        <Route path = "/chat" element = {<Chat/>} />
    )}    
      <Route path = "/signup" element = {<Signup/>} />
      <Route path = "*" element = {<NotFound/>} />
    </Routes>

    </main>
}

export default App
