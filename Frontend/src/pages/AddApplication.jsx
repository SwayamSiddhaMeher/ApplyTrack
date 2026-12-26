
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function AddApplication() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        companyName: "",
        jobTitle: "",
        location: "",
        jobUrl: "",
        status: "APPLIED",
        appliedDate: "",
        notes: ""
    });

    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Automatically hide success message after 3 seconds
    useEffect(() => {
        if (!successMessage) {
            return;
        }

        const timer = setTimeout(() => {
            setSuccessMessage("");
        }, 3000);

        return () => clearTimeout(timer);
    }, [successMessage]);

    const handleLogout = () => {
        localStorage.removeItem("applytrack_token");
        navigate("/");
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccessMessage("");
        setLoading(true);

        try {
            await API.post("/applications", formData);

            setSuccessMessage("Application added successfully!");

            setFormData({
                companyName: "",
                jobTitle: "",
                location: "",
                jobUrl: "",
                status: "APPLIED",
                appliedDate: "",
                notes: ""
            });
        } catch (err) {
            setError("Unable to add application. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="applications-container">

            <header>
                <h1>ApplyTrack</h1>

                <nav>
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/applications">Applications</Link>
                    <Link to="/add-application">Add Application</Link>
                    <Link to="/profile">My Profile</Link>
                    <button onClick={handleLogout}>Logout</button>
                </nav>
            </header>

            <div className="auth-container">
                <form className="auth-card" onSubmit={handleSubmit}>
                    <h1>Add Job Application</h1>

                    {successMessage && (
                        <p className="success-message">
                            {successMessage}
                        </p>
                    )}

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <label>Company Name</label>
                    <input
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="e.g. Google"
                        required
                    />

                    <label>Job Title</label>
                    <input
                        name="jobTitle"
                        value={formData.jobTitle}
                        onChange={handleChange}
                        placeholder="e.g. Software Engineer"
                        required
                    />

                    <label>Location</label>
                    <input
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="e.g. Bangalore"
                    />

                    <label>Job URL</label>
                    <input
                        name="jobUrl"
                        type="url"
                        value={formData.jobUrl}
                        onChange={handleChange}
                        placeholder="https://example.com/job"
                    />

                    <label>Application Status</label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="APPLIED">Applied</option>
                        <option value="ONLINE_ASSESSMENT">Online Assessment</option>
                        <option value="INTERVIEW">Interview</option>
                        <option value="OFFER_RECEIVED">Offer Received</option>
                        <option value="REJECTED">Rejected</option>
                    </select>

                    <label>Applied Date</label>
                    <input
                        name="appliedDate"
                        type="date"
                        value={formData.appliedDate}
                        onChange={handleChange}
                    />

                    <label>Notes</label>
                    <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Add notes about this application"
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Saving..." : "Save Application"}
                    </button>

                    <Link to="/applications">
                        Back to Applications
                    </Link>
                </form>
            </div>

        </div>
    );
}

export default AddApplication;
