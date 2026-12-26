import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Profile() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    const handleLogout = () => {
        localStorage.removeItem("applytrack_token");
        navigate("/");
    };

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await API.get("/auth/profile");
                setProfile(response.data);
            } catch (error) {
                console.error("Failed to load profile:", error);
            }
        };

        fetchProfile();
    }, []);

    const handleChangePassword = async (e) => {
        e.preventDefault();

        try {
            const response = await API.put("/auth/change-password", {
                currentPassword,
                newPassword
            });

            alert(response.data);

            setCurrentPassword("");
            setNewPassword("");
        } catch (error) {
            alert(error.response?.data || "Failed to change password");
        }
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>My Profile</h1>

                <nav>
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/applications">Applications</Link>
                    <button onClick={handleLogout}>Logout</button>
                </nav>
            </header>

            {profile ? (
                <>
                    <div className="profile-card">
                        <h2>Account Details</h2>
                        <p><strong>Name:</strong> {profile.fullName}</p>
                        <p><strong>Email:</strong> {profile.email}</p>
                    </div>

                    <div className="profile-card">
                        <h2>Change Password</h2>

                        <form onSubmit={handleChangePassword}>
                            <input
                                type="password"
                                placeholder="Current Password"
                                value={currentPassword}
                                onChange={(e) =>
                                    setCurrentPassword(e.target.value)
                                }
                                required
                            />

                            <input
                                type="password"
                                placeholder="New Password"
                                value={newPassword}
                                onChange={(e) =>
                                    setNewPassword(e.target.value)
                                }
                                minLength={8}
                                required
                            />

                            <button type="submit">
                                Update Password
                            </button>
                        </form>
                    </div>
                </>
            ) : (
                <p>Loading profile...</p>
            )}
        </div>
    );
}

export default Profile;
