import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api.js";
import PostCard from "../components/PostCard.jsx";

export default function Profile() {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const myId = localStorage.getItem("userId");

    const load = async () => setData(await api(`/users/${id}`));
    useEffect(() => { setData(null); load(); }, [id]);

    if (!data) return <p>Loading...</p>;
    const { user, posts } = data;

    const follow = async () => {
        await api(`/users/${id}/follow`, "PUT");
        load();
    };

    const save = async (e) => {
        e.preventDefault();
        await api("/users/me", "PUT", new FormData(e.target));
        load();
    };

    return (
        <>
            <section className="card">
                {user.profilePicture && <img className="avatar" src={user.profilePicture} alt="" />}
                <h2>{user.username}</h2>
                <p>{user.bio}</p>
                <p>{user.followers.length} followers, {user.following.length} following</p>
                {id === myId ? (
                    <form key={id} onSubmit={save}>
                        <input name="username" defaultValue={user.username} required />
                        <input name="bio" defaultValue={user.bio} placeholder="Bio" />
                        <input type="file" name="image" accept="image/*" />
                        <button>Save profile</button>
                    </form>
                ) : (
                    <button onClick={follow}>{user.followers.includes(myId) ? "Unfollow" : "Follow"}</button>
                )}
            </section>
            {posts.map((p) => <PostCard key={p._id} post={p} reload={load} />)}
        </>
    );
}
