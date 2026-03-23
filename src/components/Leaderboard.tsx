import { useEffect, useState } from "react";

export default function Leaderboard() {
  const [data, setData] = useState<any[]>([]);
  const [isUnavailable, setIsUnavailable] = useState(false);

  useEffect(() => {
    let isMounted = true;

    fetch("http://localhost:8080/leaderboard")
      .then((res) => res.json())
      .then((payload) => {
        if (!isMounted) {
          return;
        }

        setData(payload);
        setIsUnavailable(false);
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }

        setData([]);
        setIsUnavailable(true);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="leaderboard-card">
      <h2 className="leaderboard-title">Leaderboard</h2>
      {isUnavailable && <p className="leaderboard-note">Unavailable while backend is offline.</p>}
      {!isUnavailable && data.length === 0 && <p className="leaderboard-note">No scores yet.</p>}
      {data.map((user, i) => (
        <div key={i} className="leaderboard-row">
          <span>{user.username}</span>
          <strong>{user.wins}</strong>
        </div>
      ))}
    </div>
  );
}