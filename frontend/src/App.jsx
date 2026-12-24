import { Routes, Route, NavLink, Navigate } from "react-router-dom";
import Auth from "./pages/Auth.jsx";
import Feed from "./pages/Feed.jsx";
import Profile from "./pages/Profile.jsx";
import People from "./pages/People.jsx";
import Notifications from "./pages/Notifications.jsx";

export default function App() {
    if (!localStorage.getItem("token")) return <Auth />;
    const myId = localStorage.getItem("userId");

    const logout = () => {
        localStorage.clear();
        window.location.href = "/";
    };

    const links = [
        ["/", "Feed", "M3 11l9-8 9 8v10h-6v-6H9v6H3z"],
        ["/people", "People", "M9 11a4 4 0 100-8 4 4 0 000 8zM2 21a7 7 0 0114 0M17 4a4 4 0 010 7M18 14a7 7 0 014 7"],
        ["/notifications", "Alerts", "M6 17V10a6 6 0 0112 0v7l2 2H4zM10 22h4"],
        [`/profile/${myId}`, "Profile", "M12 12a5 5 0 100-10 5 5 0 000 10zM4 22a8 8 0 0116 0"],
    ];
    const icon = (d) => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
    );

    return (
        <div className="shell">
            <nav className="sidebar">
                <div className="brand">Social App</div>
                {links.map(([to, label, d]) => (
                    <NavLink key={label} to={to}>{icon(d)}{label}</NavLink>
                ))}
                <button className="logout" onClick={logout}>{icon("M10 4H4v16h6M15 8l4 4-4 4M19 12H9")}Logout</button>
            </nav>
            <main className="content">
                <Routes>
                    <Route path="/" element={<Feed />} />
                    <Route path="/people" element={<People />} />
                    <Route path="/notifications" element={<Notifications />} />
                    <Route path="/profile/:id" element={<Profile />} />
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </main>
        </div>
    );
}
