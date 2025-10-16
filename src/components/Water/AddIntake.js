import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addIntake } from "../../store/intakeSlice";
import Navbar from "../Navbar";
import { useNavigate } from "react-router-dom";
import checkAuth from "../../auth/checkAuth";

function AddIntake() {
    const [quantity, setQuantity] = useState('');
    const [error, setError] = useState('');
    const dispatch = useDispatch();
    const intakeList = useSelector((store) => store.intake.entries);
    const navigate = useNavigate();

    const today = new Date().toISOString().split('T')[0];
    const alreadyAdded = intakeList.some(entry => entry.date === today);

    function handleAdd() {
        if (!quantity) {
            setError('Quantity is required');
            return;
        }
        if (alreadyAdded) {
            setError('You already added intake for today');
            return;
        }

        const now = new Date();
        dispatch(addIntake({
            date: today,
            quantity,
            time: now.toLocaleTimeString()
        }));

        setError('');
        navigate('/dashboard');
    }

    return (
        <div>
            <Navbar />
            <div className="container mt-3">
                <h2>Add Today’s Water Intake</h2>
                {error && <div className="alert alert-danger">{error}</div>}
                <div className="form-group">
                    <label>Quantity (ml):</label>
                    <input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        className="form-control"
                    />
                </div>
                <button className="btn btn-primary mt-2" onClick={handleAdd}>Submit</button>
            </div>
        </div>
    );
}

export default checkAuth(AddIntake);
