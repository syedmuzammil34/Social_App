import { useState } from "react";
import { api } from "../api.js";

export default function Auth() {
    const [isLogin, setIsLogin] = useState(true);
    const [form, setForm] = useState({ username: "", email: "", password: "" });

    const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        const data = await api(isLogin ? "/login" : "/register", "POST", form);
        localStorage.setItem("token", data.token);
        localStorage.setItem("userId", data.id);
        window.location.href = "/";
    };

    return (
        <main className="auth">
            <h1>Social App</h1>
            <p>Apne doston ke saath baithein, baat karein.</p>
            <h2>{isLogin ? "Login" : "Create account"}</h2>
            <form className="card" onSubmit={submit}>
                {!isLogin && <input name="username" placeholder="Username" onChange={change} required />}
                <input name="email" type="email" placeholder="Email" onChange={change} required />
                <input name="password" type="password" placeholder="Password" onChange={change} required />
                <button>{isLogin ? "Login" : "Register"}</button>
            </form>
            <button className="soft" onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? "New here? Register" : "Already have an account? Login"}
            </button>
        </main>
    );
}
