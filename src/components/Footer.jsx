import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
  FaTerminal,
} from "react-icons/fa";
import { BsArrowUpRight, BsStars } from "react-icons/bs";

export default function Footer({
  className = "",
  wordmark = "HITHURSAN",
  status = "OPEN TO INTERNSHIPS & FREELANCE",
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Colombo",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const drawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, rect.width, rect.height);

    const gridSize = 40;
    ctx.strokeStyle = "rgba(30, 42, 35, 0.35)";
    ctx.lineWidth = 1;

    for (let x = 0; x < rect.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, rect.height);
      ctx.stroke();
    }
    for (let y = 0; y < rect.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(rect.width, y);
      ctx.stroke();
    }

    if (isHovered && coords.x > 0 && coords.y > 0) {
      const targetX = coords.x;
      const targetY = coords.y;

      const gradient = ctx.createRadialGradient(
        targetX,
        targetY,
        0,
        targetX,
        targetY,
        120
      );
      gradient.addColorStop(0, "rgba(0, 255, 136, 0.12)");
      gradient.addColorStop(1, "rgba(0, 255, 136, 0)");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(targetX, targetY, 120, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(0, 255, 136, 0.4)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(targetX, 0);
      ctx.lineTo(targetX, rect.height);
      ctx.moveTo(0, targetY);
      ctx.lineTo(rect.width, targetY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = "#00FF88";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(targetX - 12, targetY - 12, 24, 24);

      ctx.fillStyle = "#00FF88";
      ctx.beginPath();
      ctx.arc(targetX, targetY, 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = "10px 'Space Grotesk', monospace";
      ctx.fillStyle = "rgba(0, 255, 136, 0.8)";
      ctx.fillText(
        `LOC: [${Math.round(targetX)}, ${Math.round(targetY)}]`,
        targetX + 18,
        targetY - 8
      );
      ctx.fillText(`SEC: HTR_NODE_07`, targetX + 18, targetY + 12);
    }
  }, [coords, isHovered]);

  useEffect(() => {
    drawCanvas();
    const handleResize = () => drawCanvas();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawCanvas]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full overflow-hidden bg-[#050806] text-[#EAF6EF] pt-24 pb-12 border-t border-[#1E2A23] font-['Space_Grotesk'] select-none ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-[#00FF88] to-transparent opacity-60" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-24 bg-[#00FF88]/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-16 border-b border-[#1E2A23]/80">
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FF88] opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00FF88]" />
            </span>
            <span className="text-xs uppercase tracking-widest text-[#00FF88] font-mono">
              SYSTEM STATUS: {status}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#A7C0B2] font-mono">
            <div className="flex items-center gap-1.5">
              <FaMapMarkerAlt className="w-3.5 h-3.5 text-[#00FF88]" />
              <span>BATTICALOA, SRI LANKA</span>
            </div>
            <div className="flex items-center gap-1.5">
              <FaTerminal className="w-3.5 h-3.5 text-[#00FF88]" />
              <span>LST: {time || "00:00:00 AM"} [UTC+5:30]</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 py-16">
          <div className="md:col-span-5 space-y-4">
            <h3 className="text-xl font-bold tracking-tight text-[#EAF6EF] flex items-center gap-2">
              Hithursan Navaretnarasa
              <BsStars className="w-4 h-4 text-[#00FF88]" />
            </h3>
            <p className="text-sm text-[#A7C0B2] leading-relaxed max-w-sm">
              AI & Automation Developer building n8n workflows, LLM-powered apps and interactive WebGL experiences.
            </p>
            <div className="pt-2">
              <a
                href="mailto:htr.hithursan@gmail.com"
                className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00FF88] bg-[#00FF88]/10 border border-[#00FF88]/30 px-3.5 py-2 rounded-full hover:bg-[#00FF88]/20 transition-colors"
              >
                <span>htr.hithursan@gmail.com</span>
                <BsArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-[#A7C0B2]">
              Navigation
            </div>
            <ul className="space-y-2 text-sm">
              {[
                { name: "Home", id: "home" },
                { name: "About Me", id: "about" },
                { name: "Experience", id: "experience" },
                { name: "Featured Projects", id: "projects" },
                { name: "Skills Pipeline", id: "skills" },
                { name: "Get in Touch", id: "contact" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-[#D7DCE3] hover:text-[#00FF88] transition-colors flex items-center gap-1.5 group cursor-pointer"
                  >
                    <span className="text-[#00FF88] opacity-0 group-hover:opacity-100 transition-opacity">
                      ›
                    </span>
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-[#A7C0B2]">
              Connect
            </div>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://github.com/hithursan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-[#D7DCE3] hover:text-[#00FF88] border-b border-[#1E2A23] pb-1.5 transition-colors group"
                >
                  <span className="flex items-center gap-2">
                    <FaGithub className="w-4 h-4 text-[#A7C0B2] group-hover:text-[#00FF88]" />
                    GitHub
                  </span>
                  <BsArrowUpRight className="w-3.5 h-3.5 text-[#A7C0B2] group-hover:text-[#00FF88] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/hithurshan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-[#D7DCE3] hover:text-[#00FF88] border-b border-[#1E2A23] pb-1.5 transition-colors group"
                >
                  <span className="flex items-center gap-2">
                    <FaLinkedin className="w-4 h-4 text-[#A7C0B2] group-hover:text-[#00FF88]" />
                    LinkedIn
                  </span>
                  <BsArrowUpRight className="w-3.5 h-3.5 text-[#A7C0B2] group-hover:text-[#00FF88] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:htr.hithursan@gmail.com"
                  className="flex items-center justify-between text-[#D7DCE3] hover:text-[#00FF88] border-b border-[#1E2A23] pb-1.5 transition-colors group"
                >
                  <span className="flex items-center gap-2">
                    <FaEnvelope className="w-4 h-4 text-[#A7C0B2] group-hover:text-[#00FF88]" />
                    Direct Email
                  </span>
                  <BsArrowUpRight className="w-3.5 h-3.5 text-[#A7C0B2] group-hover:text-[#00FF88] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="relative pt-12 pb-6 border-t border-[#1E2A23] text-center overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center justify-center"
          >
            <h1 className="text-[14vw] leading-none font-extrabold tracking-tighter uppercase font-['Anton'] text-transparent bg-clip-text bg-gradient-to-b from-[#EAF6EF] via-[#A7C0B2]/80 to-[#1E2A23]/30 hover:to-[#00FF88]/40 transition-all duration-700 cursor-default select-none">
              {wordmark}
            </h1>
            <p className="text-[10px] md:text-xs font-mono uppercase tracking-[0.3em] text-[#A7C0B2] mt-2">
              BICT (Hons) Undergraduate • Uva Wellassa University of Sri Lanka
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 text-xs font-mono text-[#A7C0B2] border-t border-[#1E2A23]/60">
          <div>
            © {new Date().getFullYear()} Hithursan (HTR). All Rights Reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>ENGINEERED WITH</span>
            <span className="text-[#00FF88]">REACT • TAILWIND • FRAMER MOTION</span>
          </div>
        </div>
      </div>
    </footer>
  );
}