import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import ThemeToggler from "./ThemeToggler";
function App(){
    const {theme} = useContext(ThemeContext);
    const styles = {
        backgroundColor: theme === "light" ? "#ffffff" : "#222222",
        color: theme === "light" ? "#000000" : "#ffffff",
        height: "100vh",
        textAlign: "center",
        paddingTop: "50px",
        transition: "0.3s"
    };
    return (
        <div style={styles}>
            <h1>{theme.toUpperCase()} MODE</h1>
            <ThemeToggler />
        </div>
    );
}
export default App;
