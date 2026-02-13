import { useState } from "react";

function AuthStatus(){

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const toggleLogin = () => {
        setIsLoggedIn(prev => !prev);
    };

    return (
        <div style={{textAlign:"center", marginTop:"40px"}}>

            <h1>
                {isLoggedIn ? "Welcome Back " : "Please Log In "}
            </h1>

            <button onClick={toggleLogin}>
                {isLoggedIn ? "Logout" : "Login"}
            </button>

        </div>
    );
}

export default AuthStatus;
