import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  // const { user, logoutUser } = useAuth();

  return (
    <nav>
      <h2> Nav Component</h2>
      {/* {user ? (
        <>
          <span>Welcome, {user.email}</span>
          <button onClick={logoutUser}>Logout</button>
        </>
      ) :
       (
        <span>Please login</span>
      )} */}
    </nav>
  );
};

export default Navbar;
