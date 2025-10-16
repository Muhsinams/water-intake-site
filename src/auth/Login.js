import { useState } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../store/authSlice";
import Navbar from "../components/Navbar";
import { useNavigate, NavLink } from "react-router-dom";
import checkGuest from "./checkGuest";
import { loadUserEntries } from "../store/intakeSlice";

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();

    function loginUser() {
        if (!email || !password) {
            setError("Email and password required");
            return;
        }

        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);
        if (!user) {
            setError("Invalid email or password");
            return;
        }

        dispatch(setUser({ email }));
        dispatch(loadUserEntries());
        navigate("/dashboard");
    }

    return (
        <div>
            <Navbar />
            <div
                className="d-flex justify-content-center align-items-center"
                style={{
                    minHeight: "100vh",
                    background: "linear-gradient(to right, #74ebd5, #ACB6E5)"
                }}
            >
                <div className="card shadow p-4" style={{ width: "100%", maxWidth: "400px", backgroundColor: "rgba(255, 255, 255, 0.95)", borderRadius: "1rem" }}>
                    <h3 className="text-center mb-4">Login</h3>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <div className="form-group mb-3">
                        <label>Email:</label>
                        <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="form-group mb-3">
                        <label>Password:</label>
                        <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <button className="btn btn-primary w-100" onClick={loginUser}>Login</button>
                    <div className="text-center mt-3">
                        <small>
                            Don’t have an account? <NavLink to="/register">Register here</NavLink>
                        </small>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default checkGuest(Login);
