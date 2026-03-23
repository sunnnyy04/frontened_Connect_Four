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
    <div className="rounded-2xl bg-gradient-to-br from-white to-[#eef6ff] p-3.5 shadow-[0_12px_24px_rgba(15,23,42,0.08)]">
      <h2 className="mb-2 text-[1.05rem] font-bold text-[#1e3a8a]">Leaderboard</h2>
      {isUnavailable && (
        <p className="text-[0.92rem] font-semibold text-slate-600">Unavailable while backend is offline.</p>
      )}
      {!isUnavailable && data.length === 0 && (
        <p className="text-[0.92rem] font-semibold text-slate-600">No scores yet.</p>
      )}
      {data.map((user, i) => (
        <div
          key={i}
          className="mt-2 flex items-center justify-between rounded-[10px] border border-[#dbeafe] bg-white px-2.5 py-2 text-slate-800"
        >
          <span>{user.username}</span>
          <strong>{user.wins}</strong>
        </div>
      ))}
    </div>
  );
}