import { useState, useContext } from "react";
import { SocketContext } from "../socket/SocketContext";

function PollForm() {
    const socket = useContext(SocketContext);

    const [question, setQuestion] = useState("");
    const [options, setOptions] = useState(["", ""]);
    const [error, setError] = useState("");

    const handleOptionChange = (index, value) => {
        const updatedOptions = [...options];
        updatedOptions[index] = value;
        setOptions(updatedOptions);
    };

    const addOption = () => {
        if (options.length < 4) {
            setOptions([...options, ""]);
        }
    };

    const removeOption = (index) => {
        if (options.length > 2) {
            setOptions(options.filter((_, i) => i !== index));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const cleanQuestion = question.trim();
        const cleanOptions = options.map((opt) => opt.trim()).filter((opt) => opt !== "");

        if (!cleanQuestion) {
            setError("La question est obligatoire.");
            return;
        }

        if (cleanOptions.length < 2) {
            setError("Il faut au minimum 2 options.");
            return;
        }

        if (cleanOptions.length > 4) {
            setError("Il faut au maximum 4 options.");
            return;
        }

        socket.emit("poll:create", {
            question: cleanQuestion,
            options: cleanOptions,
        });

        setQuestion("");
        setOptions(["", ""]);
        setError("");
    };

    return (
        <form className="poll-form" onSubmit={handleSubmit}>
            <h2>Créer un sondage</h2>

            <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Question du sondage"
            />

            {options.map((option, index) => (
                <div className="option-row" key={index}>
                    <input
                        type="text"
                        value={option}
                        onChange={(e) => handleOptionChange(index, e.target.value)}
                        placeholder={`Option ${index + 1}`}
                    />

                    {options.length > 2 && (
                        <button type="button" onClick={() => removeOption(index)}>
                            X
                        </button>
                    )}
                </div>
            ))}

            {options.length < 4 && (
                <button type="button" onClick={addOption}>
                    Ajouter une option
                </button>
            )}

            {error && <p className="error">{error}</p>}

            <button type="submit">Créer le sondage</button>
        </form>
    );
}

export default PollForm;