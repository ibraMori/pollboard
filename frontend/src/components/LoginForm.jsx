import { useState } from "react";

function LoginForm({ socket, onJoin }) {
    const [pseudo, setPseudo] = useState("");

    const handleSubmit = () => {
        if (!pseudo.trim()) return;
        socket.emit("user:join", { pseudo });
        onJoin(pseudo);
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <h1>PollBoard</h1>
                <p>Entrez votre pseudo pour rejoindre les sondages en direct.</p>

                <input
                    className="login-input"
                    value={pseudo}
                    onChange={(e) => setPseudo(e.target.value)}
                    placeholder="Votre pseudo"
                />

                <button className="login-button" onClick={handleSubmit}>
                    Rejoindre
                </button>
            </div>
        </div>
    );
}

export default LoginForm;