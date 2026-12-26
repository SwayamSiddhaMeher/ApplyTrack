
import { useEffect, useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";

function Applications() {
    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState(null);
    const [selectedApplication, setSelectedApplication] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [sortOrder, setSortOrder] = useState("NEWEST");

    const [currentPage, setCurrentPage] = useState(1);
    const [applicationsPerPage, setApplicationsPerPage] = useState(5);

    const [formData, setFormData] = useState({
        companyName: "",
        jobTitle: "",
        location: "",
        jobUrl: "",
        status: "APPLIED",
        appliedDate: "",
        notes: ""
    });

    const fetchApplications = async (showSuccess = false) => {
        try {
            setLoading(true);
            setError("");
            setSuccessMessage("");

            const response = await API.get("/applications");

            setApplications(response.data);

            if (showSuccess) {
                setSuccessMessage("Applications refreshed successfully!");
            }
        } catch (err) {
            setError("Unable to load applications.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    // Automatically hide the success message after 3 seconds
    useEffect(() => {
        if (!successMessage) {
            return;
        }

        const timer = setTimeout(() => {
            setSuccessMessage("");
        }, 3000);

        return () => clearTimeout(timer);
    }, [successMessage]);

    const handleEdit = (app) => {
        setEditingId(app.id);
        setSelectedApplication(null);

        setFormData({
            companyName: app.companyName || "",
            jobTitle: app.jobTitle || "",
            location: app.location || "",
            jobUrl: app.jobUrl || "",
            status: app.status || "APPLIED",
            appliedDate: app.appliedDate || "",
            notes: app.notes || ""
        });
    };

    const handleViewDetails = (app) => {
        setSelectedApplication(app);
        setEditingId(null);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Update application and show success message
    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            await API.put(`/applications/${editingId}`, formData);

            setEditingId(null);

            await fetchApplications();

            setError("");
            setSuccessMessage("Application updated successfully!");
        } catch (err) {
            setError("Unable to update application.");
            setSuccessMessage("");
        }
    };

    // Delete application with confirmation
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmed) {
            return;
        }

        try {
            await API.delete(`/applications/${id}`);

            setApplications((prev) =>
                prev.filter((app) => app.id !== id)
            );

            if (selectedApplication?.id === id) {
                setSelectedApplication(null);
            }

            if (editingId === id) {
                setEditingId(null);
            }

            setError("");
            setSuccessMessage("Application deleted successfully!");
        } catch (err) {
            setError("Unable to delete application.");
            setSuccessMessage("");
        }
    };

    const filteredApplications = applications
        .filter((app) => {
            const company = (app.companyName || "").toLowerCase();
            const job = (app.jobTitle || "").toLowerCase();
            const search = searchTerm.toLowerCase();

            const matchesSearch =
                company.includes(search) || job.includes(search);

            const matchesStatus =
                statusFilter === "ALL" || app.status === statusFilter;

            const appliedDate = app.appliedDate || "";

            const matchesStartDate =
                !startDate || (appliedDate && appliedDate >= startDate);

            const matchesEndDate =
                !endDate || (appliedDate && appliedDate <= endDate);

            return (
                matchesSearch &&
                matchesStatus &&
                matchesStartDate &&
                matchesEndDate
            );
        })
        .sort((a, b) => {
            if (sortOrder === "NEWEST") {
                return (b.appliedDate || "").localeCompare(a.appliedDate || "");
            }

            if (sortOrder === "OLDEST") {
                return (a.appliedDate || "").localeCompare(b.appliedDate || "");
            }

            if (sortOrder === "COMPANY_ASC") {
                return (a.companyName || "").localeCompare(b.companyName || "");
            }

            if (sortOrder === "COMPANY_DESC") {
                return (b.companyName || "").localeCompare(a.companyName || "");
            }

            return 0;
        });

    // Pagination calculations
    const totalPages = Math.ceil(
        filteredApplications.length / applicationsPerPage
    );

    const startIndex = (currentPage - 1) * applicationsPerPage;

    const currentApplications = filteredApplications.slice(
        startIndex,
        startIndex + applicationsPerPage
    );

    // Count active filters
    const activeFiltersCount = [
        searchTerm.trim() !== "",
        statusFilter !== "ALL",
        startDate !== "" || endDate !== ""
    ].filter(Boolean).length;

    // Reset page when filters, sorting, or page size changes
    useEffect(() => {
        setCurrentPage(1);
    }, [
        searchTerm,
        statusFilter,
        startDate,
        endDate,
        sortOrder,
        applicationsPerPage
    ]);

    // Keep current page valid after deleting applications
    useEffect(() => {
        if (totalPages === 0 && currentPage !== 1) {
            setCurrentPage(1);
        } else if (totalPages > 0 && currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [totalPages, currentPage]);

    const clearDateFilters = () => {
        setStartDate("");
        setEndDate("");
    };

    // Clear all filters
    const clearAllFilters = () => {
        setSearchTerm("");
        setStatusFilter("ALL");
        setStartDate("");
        setEndDate("");
        setSortOrder("NEWEST");
        setCurrentPage(1);
    };

    // Export applications as CSV
    const handleExportCSV = () => {
        if (filteredApplications.length === 0) {
            alert("No applications available to export.");
            return;
        }

        const headers = [
            "Company Name",
            "Job Title",
            "Location",
            "Job URL",
            "Status",
            "Applied Date",
            "Notes"
        ];

        const escapeCSV = (value) => {
            const text = String(value ?? "");
            return `"${text.replace(/"/g, '""')}"`;
        };

        const rows = filteredApplications.map((app) => [
            app.companyName,
            app.jobTitle,
            app.location,
            app.jobUrl,
            app.status,
            app.appliedDate,
            app.notes
        ]);

        const csvContent = [
            headers.map(escapeCSV).join(","),
            ...rows.map((row) => row.map(escapeCSV).join(","))
        ].join("\r\n");

        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "ApplyTrack_Applications.csv";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };

    const handleLogout = () => {
        localStorage.removeItem("applytrack_token");
        navigate("/");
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

            <main>
                <h2>My Applications</h2>

                {loading && <p>Loading applications...</p>}

                {successMessage && (
                    <p className="success-message">
                        {successMessage}
                    </p>
                )}

                {selectedApplication && (
                    <div className="application-details">
                        <h2>Application Details</h2>

                        <p>
                            <strong>Company Name:</strong>{" "}
                            {selectedApplication.companyName || "Not provided"}
                        </p>

                        <p>
                            <strong>Job Title:</strong>{" "}
                            {selectedApplication.jobTitle || "Not provided"}
                        </p>

                        <p>
                            <strong>Location:</strong>{" "}
                            {selectedApplication.location || "Not provided"}
                        </p>

                        <p>
                            <strong>Job URL:</strong>{" "}
                            {selectedApplication.jobUrl ? (
                                <a
                                    href={selectedApplication.jobUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Visit Job Posting
                                </a>
                            ) : (
                                "Not provided"
                            )}
                        </p>

                        <p>
                            <strong>Status:</strong>{" "}
                            {(selectedApplication.status || "Not provided").replaceAll("_", " ")}
                        </p>

                        <p>
                            <strong>Applied Date:</strong>{" "}
                            {selectedApplication.appliedDate || "Not provided"}
                        </p>

                        <p>
                            <strong>Notes:</strong>{" "}
                            {selectedApplication.notes || "No notes added"}
                        </p>

                        <button
                            type="button"
                            onClick={() => setSelectedApplication(null)}
                        >
                            Close Details
                        </button>
                    </div>
                )}

                {editingId !== null && (
                    <form className="auth-card" onSubmit={handleUpdate}>
                        <h2>Edit Application</h2>

                        <label>Company Name</label>
                        <input
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            required
                        />

                        <label>Job Title</label>
                        <input
                            name="jobTitle"
                            value={formData.jobTitle}
                            onChange={handleChange}
                            required
                        />

                        <label>Location</label>
                        <input
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                        />

                        <label>Job URL</label>
                        <input
                            name="jobUrl"
                            type="url"
                            value={formData.jobUrl}
                            onChange={handleChange}
                        />

                        <label>Status</label>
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
                        />

                        <button type="submit">Update Application</button>

                        <button
                            type="button"
                            onClick={() => setEditingId(null)}
                        >
                            Cancel
                        </button>
                    </form>
                )}

                <Link to="/add-application">
                    <button>Add New Application</button>
                </Link>

                {error && <p className="error-message">{error}</p>}

                <div className="search-filter">
                    <input
                        type="text"
                        placeholder="Search company or job title..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="ALL">All Applications</option>
                        <option value="APPLIED">Applied</option>
                        <option value="ONLINE_ASSESSMENT">Online Assessment</option>
                        <option value="INTERVIEW">Interview</option>
                        <option value="OFFER_RECEIVED">Offer Received</option>
                        <option value="REJECTED">Rejected</option>
                    </select>

                    <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                    >
                        <option value="NEWEST">Newest First</option>
                        <option value="OLDEST">Oldest First</option>
                        <option value="COMPANY_ASC">Company Name (A-Z)</option>
                        <option value="COMPANY_DESC">Company Name (Z-A)</option>
                    </select>

                    <button onClick={handleExportCSV}>
                        Export CSV
                    </button>

                    <button onClick={clearAllFilters}>
                        Clear All Filters
                    </button>

                    <button
                        type="button"
                        onClick={() => fetchApplications(true)}
                        disabled={loading}
                    >
                        {loading ? "Refreshing..." : "Refresh Applications"}
                    </button>
                </div>

                <div className="date-filter">
                    <div>
                        <label>Start Date</label>
                        <input
                            type="date"
                            value={startDate}
                            max={endDate || undefined}
                            onChange={(e) => setStartDate(e.target.value)}
                        />
                    </div>

                    <div>
                        <label>End Date</label>
                        <input
                            type="date"
                            value={endDate}
                            min={startDate || undefined}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                    </div>

                    <button onClick={clearDateFilters}>
                        Clear Date Filters
                    </button>
                </div>

                {/* Application summary cards */}
                <div className="application-summary">
                    <div className="summary-card">
                        <h3>Total Applications</h3>
                        <p>{applications.length}</p>
                    </div>

                    <div className="summary-card">
                        <h3>Displayed on This Page</h3>
                        <p>{currentApplications.length}</p>
                    </div>

                    <div className="summary-card">
                        <h3>Active Filters</h3>
                        <p>{activeFiltersCount}</p>
                    </div>
                </div>

                <p>
                    Showing {filteredApplications.length} of {applications.length} applications
                </p>

                {/* Page size selector */}
                <div className="page-size-selector">
                    <label htmlFor="pageSize">Applications per page:</label>

                    <select
                        id="pageSize"
                        value={applicationsPerPage}
                        onChange={(e) =>
                            setApplicationsPerPage(Number(e.target.value))
                        }
                    >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                    </select>
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>Company</th>
                            <th>Job Title</th>
                            <th>Location</th>
                            <th>Status</th>
                            <th>Applied Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {!loading && currentApplications.map((app) => (
                            <tr key={app.id}>
                                <td>{app.companyName}</td>
                                <td>{app.jobTitle}</td>
                                <td>{app.location}</td>
                                <td>
                                    <span className={`status-badge ${(app.status || "").toLowerCase()}`}>
                                        {(app.status || "").replace("_", " ")}
                                    </span>
                                </td>
                                <td>{app.appliedDate}</td>
                                <td>
                                    <button onClick={() => handleViewDetails(app)}>
                                        View Details
                                    </button>

                                    <button onClick={() => handleEdit(app)}>
                                        Edit
                                    </button>

                                    <button onClick={() => handleDelete(app.id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {/* Improved empty state */}
                        {!loading && filteredApplications.length === 0 && (
                            <tr>
                                <td colSpan="6">
                                    <div className="empty-state">
                                        <h3>No Applications Found</h3>

                                        <p>
                                            {applications.length === 0
                                                ? "You haven't added any job applications yet."
                                                : "No applications match your current search or filters."}
                                        </p>

                                        {applications.length === 0 ? (
                                            <Link to="/add-application">
                                                Add Your First Application
                                            </Link>
                                        ) : (
                                            <button onClick={clearAllFilters}>
                                                Clear All Filters
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                {/* Pagination controls */}
                {!loading && filteredApplications.length > 0 && (
                    <div className="pagination">
                        <button
                            onClick={() => setCurrentPage((prev) => prev - 1)}
                            disabled={currentPage === 1}
                        >
                            Previous
                        </button>

                        <span>
                            Page {currentPage} of {totalPages}
                        </span>

                        <button
                            onClick={() => setCurrentPage((prev) => prev + 1)}
                            disabled={currentPage === totalPages}
                        >
                            Next
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}

export default Applications;
