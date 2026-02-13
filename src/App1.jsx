import { UserProvider } from "./UserContext";
import Login from "./Login";
import UserProfile from "./UserProfile";

function App1() {
  return (
    <UserProvider>
      <Login />
      <UserProfile />
    </UserProvider>
  );
}
export default App1;
