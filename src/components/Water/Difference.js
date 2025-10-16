import { useState } from "react";
import { useSelector } from "react-redux";
import Navbar from "../Navbar";
import checkAuth from "../../auth/checkAuth";

function Difference() {
    const [date1, setDate1] = useState('');
    const [date2, setDate2] = useState('');
    const [result, setResult] = useState(null);
    const intakeList = useSelector((store) => store.intake.entries);

    function compare() {
        const d1 = intakeList.find(e => e.date === date1);
        const d2 = intakeList.find(e => e.date === date2);
        if (!d1 || !d2) {
            setResult('Both dates must have entries');
        } else {
            const diff = Math.abs(d1.quantity - d2.quantity);
            setResult(`The difference in intake is ${diff} ml`);
        }
    }

    return (
        <div>
            <Navbar />
            <div className="container mt-3">
                <h2>Compare Intake Between Two Dates</h2>
                <div className="form-group">
                    <label>Date 1:</label>
                    <input type="date" className="form-control" value={date1} onChange={e => setDate1(e.target.value)} />
                </div>
                <div className="form-group">
                    <label>Date 2:</label>
                    <input type="date" className="form-control" value={date2} onChange={e => setDate2(e.target.value)} />
                </div>
                <button className="btn btn-success mt-2" onClick={compare}>Compare</button>
                {result && <div className="alert alert-info mt-3">{result}</div>}
            </div>
        </div>
    );
}

export default checkAuth(Difference);
