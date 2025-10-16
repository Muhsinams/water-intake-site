import { NavLink } from "react-router-dom";
import Navbar from "./Navbar";

function Home() {
  return (
    <>
      <Navbar />
      <div className="d-flex justify-content-center align-items-center text-center"
           style={{
             minHeight: "100vh",
             background: "linear-gradient(to right, #e0c3fc, #8ec5fc)"
           }}>
        <div className="p-4 bg-white shadow rounded" style={{ maxWidth: "600px" }}>
          <h1 className="mb-3">Welcome to the Daily Water Tracker</h1>
          <p>Track your daily water intake and stay hydrated!</p>
          <div className="mt-4">
            <NavLink to="/login" className="btn btn-primary mx-2">Login</NavLink>
            <NavLink to="/register" className="btn btn-success mx-2">Register</NavLink>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
