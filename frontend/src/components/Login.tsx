import { useState } from "react";
import api, { getCsrfCookie } from "../api";

function Login({ onLogin }: { onLogin: () => void }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const login = async () => {
        try {
            await getCsrfCookie();

            await api.post("/login", {
                email: email,
                password: password
            });

            const response = await api.get("/api/user");

            console.log(response.data);
            onLogin();
            setMessage("Sikeres bejelentkezés!");
        } catch (error: any) {
            console.log(error.response?.data);
            setMessage("Sikertelen bejelentkezés!");
        }
    };

    return (
        <div>
            <h2>Bejelentkezés</h2>

            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={event => setEmail(event.target.value)}
            />

            <input
                type="password"
                placeholder="Jelszó"
                value={password}
                onChange={event => setPassword(event.target.value)}
            />

            <button onClick={login}>Bejelentkezés</button>

            <p>{message}</p>
        </div>
    );
}

export default Login;