"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Monitor, Smartphone, Wifi, Battery } from "lucide-react";

const projects = [
  { name: "Nume Wealth", color: "from-cyan-500/20 to-blue-600/20" },
  { name: "GenComm AI", color: "from-violet-500/20 to-purple-600/20" },
  { name: "PitchPlaylists", color: "from-emerald-500/20 to-teal-600/20" },
];

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-200, 200], [8, -8]), { stiffness: 120, damping: 20 });
  const rotateY = useSpring(useTransform(mx, [-200, 200], [-10, 10]), { stiffness: 120, damping: 20 });

  function onMove(e: React.MouseEvent) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(e.clientX - r.left - r.width / 2);
    my.set(e.clientY - r.top - r.height / 2);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative mx-auto flex h-[400px] w-full max-w-xl items-center justify-center sm:h-[460px]"
      style={{ perspective: 1200 }}
    >
      {/* Ambient glow behind devices */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/15 via-blue-600/10 to-violet-600/15 blur-3xl" />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative flex w-full items-end justify-center gap-4 sm:gap-6"
      >
        {/* Laptop */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative z-10 w-[72%] max-w-md"
        >
          {/* Screen */}
          <div className="overflow-hidden rounded-t-xl border border-white/15 border-b-0 bg-[#0c1222] shadow-2xl shadow-cyan-500/10">
            {/* Browser bar */}
            <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.03] px-3 py-2">
              <div className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-red-400/70" />
                <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
              </div>
              <div className="mx-auto flex h-5 flex-1 max-w-[200px] items-center justify-center rounded-md bg-white/5 text-[9px] text-zinc-500">
                gencomm.ai
              </div>
            </div>

            {/* App UI */}
            <div className="p-3 sm:p-4">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-zinc-500">Dashboard</p>
                  <p className="text-sm font-semibold text-white">Analytics</p>
                </div>
                <div className="flex gap-1">
                  {[65, 40, 80, 55, 90, 70].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: h * 0.35 }}
                      transition={{ delay: 0.9 + i * 0.08, duration: 0.5 }}
                      className="w-2 rounded-sm bg-gradient-to-t from-cyan-600 to-cyan-400"
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-white/5 bg-white/[0.03] p-2">
                  <p className="text-[9px] text-zinc-500">Users</p>
                  <p className="text-lg font-bold text-cyan-400">2.4k</p>
                </div>
                <div className="rounded-lg border border-white/5 bg-white/[0.03] p-2">
                  <p className="text-[9px] text-zinc-500">Revenue</p>
                  <p className="text-lg font-bold text-emerald-400">+38%</p>
                </div>
              </div>

              <div className="mt-2 space-y-1 rounded-lg border border-white/5 bg-[#080d18] p-2 font-mono text-[9px] sm:text-[10px]">
                <p className="text-violet-400">const <span className="text-cyan-300">deploy</span> = () =&gt; {"{"}</p>
                <p className="pl-3 text-zinc-400">stack: <span className="text-amber-300">&apos;next+flutter&apos;</span>,</p>
                <p className="pl-3 text-emerald-400">status: <span className="text-emerald-300">&apos;shipped&apos;</span></p>
                <p className="text-violet-400">{"}"}</p>
              </div>
            </div>
          </div>

          {/* Laptop base */}
          <div className="h-3 rounded-b-lg bg-gradient-to-b from-zinc-600/50 to-zinc-800/30" />
          <div className="mx-auto h-1 w-[40%] rounded-b-full bg-zinc-700/40" />
        </motion.div>

        {/* Phone */}
        <motion.div
          initial={{ opacity: 0, y: 60, x: 20 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          transition={{ delay: 0.65, duration: 0.8 }}
          className="relative z-20 w-[28%] max-w-[110px] flex-shrink-0 sm:max-w-[130px]"
          style={{ transform: "translateZ(40px)" }}
        >
          <div className="overflow-hidden rounded-[1.25rem] border-2 border-zinc-700/80 bg-[#0c1222] shadow-xl shadow-blue-500/20">
            <div className="flex items-center justify-between px-2 py-1 text-[7px] text-zinc-400">
              <span>9:41</span>
              <div className="flex gap-0.5">
                <Wifi size={8} />
                <Battery size={8} />
              </div>
            </div>
            <div className="border-t border-white/5 bg-gradient-to-b from-cyan-500/10 to-transparent p-2">
              <div className="mb-2 flex items-center gap-1">
                <Monitor size={10} className="text-cyan-400" />
                <Smartphone size={10} className="text-blue-400" />
              </div>
              <p className="text-[9px] font-semibold text-white">Nume Wealth</p>
              <p className="mt-0.5 text-[7px] text-zinc-500">Fintech Mobile App</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "72%" }}
                  transition={{ delay: 1.2, duration: 1 }}
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
                />
              </div>
              <p className="mt-1 text-[7px] text-cyan-400">Portfolio +12.4%</p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Project chips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="absolute -bottom-2 left-0 right-0 flex flex-wrap justify-center gap-2"
      >
        {projects.map((p, i) => (
          <motion.span
            key={p.name}
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
            className={`rounded-full border border-white/10 bg-gradient-to-r ${p.color} px-3 py-1 text-[10px] font-medium text-zinc-300 backdrop-blur-sm sm:text-xs`}
          >
            {p.name}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
