import { useSelector, useDispatch } from "react-redux";
import Navbar from "./Navbar";
import { deleteIntake } from "../store/intakeSlice";
import checkAuth from "../auth/checkAuth";
import { useState } from "react";

function Dashboard() {
    const intakeList = useSelector((store) => store.intake.entries);
    const dispatch = useDispatch();

    const [currentPage, setCurrentPage] = useState(1);
    const entriesPerPage = 5;
    const totalPages = Math.ceil(intakeList.length / entriesPerPage);
    const indexOfLastEntry = currentPage * entriesPerPage;
    const indexOfFirstEntry = indexOfLastEntry - entriesPerPage;
    const currentEntries = intakeList.slice(indexOfFirstEntry, indexOfLastEntry);

    // Delete modal state
    const [selectedDate, setSelectedDate] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    function confirmDelete() {
        dispatch(deleteIntake(selectedDate));
        setShowDeleteModal(false);
    }

    return (
        <div>
            <Navbar />
            <div className="container mt-3">
                <h2>Your Water Intake Entries</h2>

                {intakeList.length === 0 ? (
                    <p>No entries yet.</p>
                ) : (
                    <>
                        <table className="table table-bordered">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Quantity (ml)</th>
                                    <th>Added Time</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentEntries.map((entry, index) => (
                                    <tr key={index}>
                                        <td>{entry.date}</td>
                                        <td>{entry.quantity}</td>
                                        <td>{entry.time}</td>
                                        <td>
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => {
                                                    setSelectedDate(entry.date);
                                                    setShowDeleteModal(true);
                                                }}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {/* Pagination */}
                        <div className="d-flex justify-content-between align-items-center mt-3">
                            <button
                                className="btn btn-outline-secondary"
                                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                            >
                                Previous
                            </button>

                            <span>Page {currentPage} of {totalPages}</span>

                            <button
                                className="btn btn-outline-secondary"
                                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                            >
                                Next
                            </button>
                        </div>
                    </>
                )}
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteModal && (
                <div className="modal fade show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Confirm Delete</h5>
                                <button type="button" className="btn-close" onClick={() => setShowDeleteModal(false)}></button>
                            </div>
                            <div className="modal-body">
                                <p>Are you sure you want to delete the entry for <strong>{selectedDate}</strong>?</p>
                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-secondary" onClick={() => setShowDeleteModal(false)}>Cancel</button>
                                <button className="btn btn-danger" onClick={confirmDelete}>Delete</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default checkAuth(Dashboard);
