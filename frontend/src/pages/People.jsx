import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";

export default function People() {
    const [users, setUsers] = useState([]);
    const myId = localStorage.getItem("userId");

    const load = async () => setUsers(await api("/users"));
    useEffect(() => { load(); }, []);

    const follow = async (id) => {
        await api(`/users/${id}/follow`, "PUT");
        load();
    };

    const cards = users.map((u) => (
        <div className="card" key={u._id}>
            <div className="head">
                {u.profilePicture
                    ? <img className="dot" src={u.profilePicture} alt="" />
                    : <span className="dot">{u.username[0].toUpperCase()}</span>}
                <Link to={`/profile/${u._id}`}><b>{u.username}</b></Link>
            </div>
            <p>{u.bio}</p>
            <button onClick={() => follow(u._id)}>{u.followers.includes(myId) ? "Unfollow" : "Follow"}</button>
        </div>
    ));

    return (
        <>
            <h1>People</h1>
            {cards}
        </>
    );
}
