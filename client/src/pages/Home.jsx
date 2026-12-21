import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Home() {
  const { user } = useContext(AuthContext);

  return (
    <div>
      <h2>Welcome to StudyAI</h2>
      <p>Manage your study tasks in one place.</p>
      {user ? (
        <Link to="/dashboard">Go to Dashboard</Link>
      ) : (
        <p>
          <Link to="/login">Login</Link> or <Link to="/register">Register</Link> to start.
        </p>
      )}
    </div>
  );
}

export default Home;
