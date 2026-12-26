
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid
} from "recharts";
import API from "../services/api";

const COLORS = [
    "#3b82f6",
    "#f59e0b",
    "#8b5cf6",
    "#10b981",
    "#ef4444",
    "#64748b"
];

function Dashboard() {
    const navigate = useNavigate();

    const [stats, setStats] = useState(null);
    const [error, setError] = useState("");
    const [recentApplications, setRecentApplications] = useState([]);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await API.get("/dashboard/stats");
                setStats(response.data);

                const applicationsResponse = await API.get("/applications");
                setRecentApplications(
                    applicationsResponse.data.slice(0, 5)
                );
            } catch (err) {
                setError("Unable to load dashboard. Please login again.");

                localStorage.removeItem("applytrack_token");
                navigate("/");
            }
        };

        fetchStats();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("applytrack_token");
        navigate("/");
    };

    if (error) {
        return <h2>{error}</h2>;
    }

    if (!stats) {
        return <h2>Loading dashboard...</h2>;
    }
    const progressStages = [
        { name: "Applied", value: stats.applied },
        { name: "Online Assessment", value: stats.onlineAssessment },
        { name: "Interviews", value: stats.interviews },
        { name: "Offers Received", value: stats.offersReceived }
    ];

    const getPercentage = (value) => {
        if (stats.totalApplications === 0) return 0;

        return Math.round(
            (value / stats.totalApplications) * 100
        );
    };

    const chartData = [
        { name: "Applied", value: stats.applied },
        { name: "Online Assessment", value: stats.onlineAssessment },
        { name: "Interviews", value: stats.interviews },
        { name: "Offers Received", value: stats.offersReceived },
        { name: "Rejected", value: stats.rejected }
    ];

    return (
        <div className="dashboard-container">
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
                <h2>Dashboard Overview</h2>
                <p>Track and manage your job applications.</p>

                <div className="stats-grid">
                    <div className="stat-card">
                        <h3>Total Applications</h3>
                        <h2>{stats.totalApplications}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Applied</h3>
                        <h2>{stats.applied}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Online Assessment</h3>
                        <h2>{stats.onlineAssessment}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Interviews</h3>
                        <h2>{stats.interviews}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Offers Received</h3>
                        <h2>{stats.offersReceived}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Rejected</h3>
                        <h2>{stats.rejected}</h2>
                    </div>
                </div>

                
                <section className="progress-section">
                    <h2>Application Progress</h2>

                    <div className="progress-grid">
                        {progressStages.map((stage) => (
                            <div className="progress-item" key={stage.name}>
                                <div className="progress-info">
                                    <span>{stage.name}</span>
                                    <span>{getPercentage(stage.value)}%</span>
                                </div>

                                <div className="progress-track">
                                    <div
                                        className="progress-fill"
                                        style={{
                                            width: `${getPercentage(stage.value)}%`
                                        }}
                                    ></div>
                                </div>

                                <p>{stage.value} applications</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="charts-section">
                    <h2>Application Analytics</h2>

                    <div className="charts-grid">
                        <div className="chart-card">
                            <h3>Applications by Status</h3>

                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Pie
                                        data={chartData.filter(item => item.value > 0)}
                                        dataKey="value"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={100}
                                        label
                                    >
                                        {chartData
                                            .filter(item => item.value > 0)
                                            .map((entry) => (
                                                <Cell
                                                    key={entry.name}
                                                    fill={COLORS[chartData.indexOf(entry)]}
                                                />
                                            ))}
                                    </Pie>

                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="chart-card">
                            <h3>Application Status Overview</h3>

                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis
                                        dataKey="name"
                                        angle={-15}
                                        textAnchor="end"
                                        height={70}
                                        interval={0}
                                    />
                                    <YAxis allowDecimals={false} />
                                    <Tooltip />
                                    <Bar
                                        dataKey="value"
                                        fill="#3b82f6"
                                        radius={[6, 6, 0, 0]}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </section>

                <section className="recent-applications">
                    <h2>Recent Applications</h2>

                    {recentApplications.length === 0 ? (
                        <p>No applications added yet.</p>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th>Company</th>
                                    <th>Job Title</th>
                                    <th>Status</th>
                                    <th>Applied Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                {recentApplications.map((app) => (
                                    <tr key={app.id}>
                                        <td>{app.companyName}</td>
                                        <td>{app.jobTitle}</td>
                                        <td>{app.status.replace("_", " ")}</td>
                                        <td>{app.appliedDate}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}

                    <Link to="/applications">View All Applications</Link>
                </section>
            </main>
        </div>
    );
}

export default Dashboard;
