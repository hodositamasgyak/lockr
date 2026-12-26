import { useState } from "react";
import api, { getCsrfCookie } from "../api";

function Register({ onRegister }: { onRegister: () => void }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const register = async () => {
        try {
            await getCsrfCookie();

            await api.post("/register", {
                name: name,
                email: email,
                password: password
            });

            const response = await api.get("/api/user");
            console.log(response.data);
            onRegister();
            setMessage("Sikeres regisztráció!");
        } catch (error) {
            setMessage("Hiba történt a regisztráció során!");
        }
    };

    return (
        <div>
            <h2>Regisztráció</h2>

            <input
                type="text"
                placeholder="Név"
                value={name}
                onChange={event => setName(event.target.value)}
            />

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

            <button onClick={register}>Regisztráció</button>

            <p>{message}</p>
        </div>
    );
}

export default Register;