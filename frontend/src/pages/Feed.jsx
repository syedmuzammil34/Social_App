import { useEffect, useState } from "react";
import { api } from "../api.js";
import PostCard from "../components/PostCard.jsx";

export default function Feed() {
    const [posts, setPosts] = useState([]);
    const [text, setText] = useState("");

    const load = async () => setPosts(await api("/posts"));
    useEffect(() => { load(); }, []);

    const create = async (e) => {
        e.preventDefault();
        const form = e.target;
        await api("/posts", "POST", new FormData(form));
        setText("");
        form.reset();
        load();
    };

    return (
        <>
            <h1>Feed</h1>
            <form className="card" onSubmit={create}>
                <textarea name="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="What's on your mind?" maxLength={500} required />
                <input type="file" name="image" accept="image/*" />
                <button>Post</button>
            </form>
            {posts.length === 0 && <p>No posts yet. Write one or follow someone from People.</p>}
            {posts.map((p) => <PostCard key={p._id} post={p} reload={load} />)}
        </>
    );
}
