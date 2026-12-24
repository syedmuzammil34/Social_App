const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const api = async (path, method = "GET", body) => {
    const isFile = body instanceof FormData;
    const res = await fetch(BASE + path, {
        method,
        headers: {
            ...(!isFile && { "Content-Type": "application/json" }),
            Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: isFile ? body : body && JSON.stringify(body)
    });
    const data = await res.json();

    if (!res.ok) {
        // Token expire ho gaya to logout
        if (res.status === 401 && localStorage.getItem("token")) {
            localStorage.clear();
            window.location.href = "/";
        }
        alert(data.message);
        throw new Error(data.message);
    }
    return data;
};
