import { useContext } from "react";
import { UserContext } from "./UserContext";
function UserProfile() {
  const { user, logout } = useContext(UserContext);
  if (!user) {
    return <h2>No user logged in</h2>;
  }
  return (
    <>
      <h2>User Profile</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <button onClick={logout}>Logout</button>
    </>
  );
}
export default UserProfile;
