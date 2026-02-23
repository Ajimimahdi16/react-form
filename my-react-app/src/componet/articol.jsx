import { useState } from "react";

export default function Lista() {
    const [newItem, setNewItem] = useState(""); 
    const [liste, setListe] = useState([
        "HTML",
        "Css",
        "Javscript",
        "React"
    ]);

        function addItem(event) {
        event.preventDefault();
        
    }


return (
        <div className="articoli">
            <h1>Lista completa Boolean Corso 2026</h1>
            <ul>
                {liste.map((sigleLista, index) => (
                    <li key={index}>{sigleLista}</li>
                ))}
            </ul>

            <form onSubmit={addItem}>
                <input
                    type="text"
                    placeholder="Aggiungi tecnologia..."
                    value={newItem}
                    onChange={(event) => setNewItem(event.target.value)}
                />
                <button type="submit" className="submit">Aggiungi</button>
            </form>
        </div>
    );
}