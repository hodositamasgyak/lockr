import { useState } from "react";
import api, { getCsrfCookie } from "../api";

function Logout({ onLogout }: { onLogout: () => void }) {
    const [message, setMessage] = useState("");

    const logout = async () => {
        try {
            await getCsrfCookie();
            await api.post("/logout");
            onLogout();
            setMessage("Sikeres kijelentkezés!");
            try {
                await api.get("/api/user");
            } catch (error: any) {
                console.log(error.response?.status);
            }
        } catch (error: any) {
            console.log(error.response?.data);
            setMessage("Hiba történt a kijelentkezés során!");
        }
    };

    return (
        <div>
            <button onClick={logout}>Kijelentkezés</button>
            <p>{message}</p>
        </div>
    );
}

export default Logout;