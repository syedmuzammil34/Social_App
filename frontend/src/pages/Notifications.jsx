import { useEffect, useState } from "react";
import { api } from "../api.js";

const messages = { like: "liked your post", comment: "commented on your post", follow: "followed you" };

export default function Notifications() {
    const [list, setList] = useState([]);

    const load = async () => setList(await api("/notifications"));
    useEffect(() => { load(); }, []);

    const markRead = async () => {
        await api("/notifications/read", "PUT");
        load();
    };

    return (
        <>
            <h1>Notifications</h1>
            <button onClick={markRead}>Mark all as read</button>
            {list.length === 0 && <p>No notifications yet.</p>}
            {list.map((n) => (
                <p className="card" key={n._id}>
                    {!n.read && "🔵 "}<b>{n.sender?.username}</b> {messages[n.type]}
                </p>
            ))}
        </>
    );
}
