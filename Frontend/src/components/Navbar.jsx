import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="p-4 bg-gray-800 text-white flex gap-5">
      <Link to="/">Home</Link>
      <Link to="/jobs">Jobs</Link>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/analyze">AI Resume</Link>
      <Link to="/login">Login</Link>
    </nav>
  );
}

export default Navbar;