import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import Navbar from "../components/Navbar";

function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    function registerUser() {
    if (!email || !password || !confirmPassword) {
        setError("All fields are required");
    } else if (password !== confirmPassword) {
        setError("Passwords do not match");
    } else {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const userExists = users.find(user => user.email === email);
        if (userExists) {
            setError("User already exists");
            return;
        }

        users.push({ email, password });
        localStorage.setItem('users', JSON.stringify(users));
        setError('');
        navigate('/login'); // ✅ Go to Login after Register
    }
}


    return (
        <div>
            <Navbar />
            <div
                className="d-flex justify-content-center align-items-center"
                style={{
                    minHeight: "100vh",
                    background: "linear-gradient(to right, #a1c4fd, #c2e9fb)"
                }}
            >
                <div className="card shadow p-4" style={{ width: "100%", maxWidth: "400px", backgroundColor: "rgba(255, 255, 255, 0.95)", borderRadius: "1rem" }}>
                    <h3 className="text-center mb-4">Register</h3>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <div className="form-group mb-3">
                        <label>Email:</label>
                        <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="form-group mb-3">
                        <label>Password:</label>
                        <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <div className="form-group mb-3">
                        <label>Confirm Password:</label>
                        <input type="password" className="form-control" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                    </div>
                    <button className="btn btn-success w-100" onClick={registerUser}>Register</button>
                    <div className="text-center mt-3">
                        <small>
                            Already have an account? <NavLink to="/login">Login here</NavLink>
                        </small>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;
