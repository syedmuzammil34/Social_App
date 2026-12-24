import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";

export default function PostCard({ post, reload }) {
    const [text, setText] = useState("");
    const myId = localStorage.getItem("userId");

    const send = async (path, method, body) => {
        await api(path, method, body);
        reload();
    };

    const comment = async (e) => {
        e.preventDefault();
        await send(`/posts/${post._id}/comments`, "POST", { text });
        setText("");
    };

    return (
        <article className="card">
            <div className="head">
                {post.user.profilePicture
                    ? <img className="dot" src={post.user.profilePicture} alt="" />
                    : <span className="dot">{post.user.username[0].toUpperCase()}</span>}
                <div>
                    <Link to={`/profile/${post.user._id}`}><b>{post.user.username}</b></Link>
                    <small>{new Date(post.createdAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</small>
                </div>
            </div>
            <p className="text">{post.text}</p>
            {post.image && <img src={post.image} alt="" />}
            <div>
                <button className={post.likes.includes(myId) ? "liked" : "soft"} onClick={() => send(`/posts/${post._id}/like`, "PUT")}>
                    {post.likes.includes(myId) ? "♥ Liked" : "♡ Like"} {post.likes.length}
                </button>
                {post.user._id === myId && (
                    <button className="soft" onClick={() => window.confirm("Delete this post?") && send(`/posts/${post._id}`, "DELETE")}>Delete</button>
                )}
            </div>
            {post.comments.map((c) => (
                <p key={c._id}><b>{c.user?.username}:</b> {c.text}</p>
            ))}
            <form className="row" onSubmit={comment}>
                <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a comment" required />
                <button>Comment</button>
            </form>
        </article>
    );
}
