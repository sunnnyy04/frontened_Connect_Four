import { useState } from "react";

export default function Lobby({ onJoin }: { onJoin: (name: string) => void }) {
  const [name, setName] = useState("");

  return (
    <div className="relative z-10 mx-auto mt-[8vh] w-full max-w-[460px] rounded-[22px] bg-white/70 p-5 shadow-[0_18px_38px_rgba(23,8,62,0.25),inset_0_0_0_1px_rgba(255,255,255,0.6)] backdrop-blur md:mt-[12vh] md:p-7">
      <h2 className="m-0 font-[Bungee] text-[1.8rem] text-[#3a0ca3]">Drop In And Play</h2>
      <p className="mb-[18px] mt-2.5 font-semibold text-slate-700">
        Choose your username and start a colorful match.
      </p>
      <input
        className="w-full rounded-[14px] border-2 border-[#90e0ef] bg-white px-3.5 py-3 text-base font-semibold text-slate-800 outline-none focus:border-[#f15bb5] focus:shadow-[0_0_0_4px_rgba(241,91,181,0.2)]"
        placeholder="Your nickname"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button
        className="mt-3.5 w-full cursor-pointer rounded-[14px] border-0 bg-gradient-to-br from-[#f15bb5] to-[#9b5de5] px-3 py-3 text-base font-extrabold tracking-[0.03em] text-white transition hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(155,93,229,0.38)]"
        onClick={() => onJoin(name || "Player")}
      >
        Join Game
      </button>
    </div>
  );
}