import { useState } from "react";

export default function Lobby({ onJoin }: { onJoin: (name: string) => void }) {
  const [name, setName] = useState("");

  return (
    <div className="lobby-card">
      <h2 className="lobby-title">Drop In And Play</h2>
      <p className="lobby-subtitle">Choose your username and start a colorful match.</p>
      <input
        className="lobby-input"
        placeholder="Your nickname"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button className="lobby-button" onClick={() => onJoin(name || "Player")}>Join Game</button>
    </div>
  );
}