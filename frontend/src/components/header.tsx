import { AppBar, Toolbar } from "@mui/material";
import React from "react";
import Logo from "./shared/Logo";
import { useAuth } from "../context/AuthContext";
import NavigationLink from "./shared/NavigationLink";

const Header = () => {
    const auth = useAuth();
    try{
    return <AppBar 
    sx={{bgcolor : "transparent", position : "static", boxShadow : "none "}}>
        <Toolbar sx={{display: "flex"}}>
            <Logo/>
            <div>{auth?.isLoggedIn ? (<>
            <NavigationLink 
                bg="#00fffc"
                to="/chat"
                text="Go to chat"
                textcolor="black"
            />
            <NavigationLink
                bg="#51538f"
                textcolor="white"
                to="/"
                text="logout"
                onClick={auth.logout}
            />
            </>
        ) : (
        <>
        <NavigationLink 
                bg="#00fffc"
                to="/login"
                text="login"
                textcolor="black"
            />
            <NavigationLink
                bg="#51538f"
                textcolor="white"
                to="/signup"
                text="signup"
            /> 
        </>)}</div>
        </Toolbar>
    </AppBar>;
    }
    catch(error){
        console.log(error);
    }
};

export default Header;