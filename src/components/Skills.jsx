import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { 
  FaReact, 
  FaPython, 
  FaGitAlt, 
  FaBrain, 
  FaRobot, 
  FaNetworkWired, 
  FaChartLine,
  FaProjectDiagram,
  FaBolt
} from 'react-icons/fa';
import { 
  SiTailwindcss, 
  SiTypescript, 
  SiFastapi, 
  SiPandas, 
  SiNumpy, 
  SiScikitlearn, 
  SiSupabase
} from 'react-icons/si';

const phases = [
  {
    id: "01",
    phaseTag: "PHASE 01",
    category: "FRONTEND & CORE APIS",
    title: "Full-Stack Web Dev",
    tagline: "High-performance reactive interfaces and scalable REST architectures.",
    skills: [
      { name: "React.js / Next.js", level: "90%", icon: FaReact },
      { name: "TypeScript / JS", level: "85%", icon: SiTypescript },
      { name: "Tailwind CSS", level: "95%", icon: SiTailwindcss },
      { name: "FastAPI / Node APIs", level: "85%", icon: SiFastapi },
      { name: "Supabase & SQL", level: "80%", icon: SiSupabase },
      { name: "Git & CI/CD Basics", level: "90%", icon: FaGitAlt },
    ]
  },
  {
    id: "02",
    phaseTag: "PHASE 02",
    category: "AUTONOMOUS PIPELINES",
    title: "Workflow Automation",
    tagline: "Zero-latency business operations powered by n8n multi-agent logic.",
    skills: [
      { name: "n8n Orchestration", level: "95%", icon: FaProjectDiagram },
      { name: "Webhook Integrations", level: "90%", icon: FaNetworkWired },
      { name: "Multi-Agent AI Routing", level: "85%", icon: FaRobot },
      { name: "Automated Data Scraping", level: "85%", icon: FaChartLine },
      { name: "Error Triage & Fallback", level: "88%", icon: FaBolt },
      { name: "Telegram / Mail Bots", level: "92%", icon: FaNetworkWired },
    ]
  },
  {
    id: "03",
    phaseTag: "PHASE 03",
    category: "INTELLIGENCE ENGINE",
    title: "AI & Data Science",
    tagline: "Predictive modeling, data manipulation, and contextual RAG pipelines.",
    skills: [
      { name: "Python for Data Science", level: "90%", icon: FaPython },
      { name: "Pandas & NumPy", level: "85%", icon: SiPandas },
      { name: "Scikit-Learn (ML)", level: "75% (Learning)", icon: SiScikitlearn },
      { name: "RAG & Vector Stores", level: "70% (Learning)", icon: FaBrain },
      { name: "LLM Tooling & Prompting", level: "88%", icon: FaRobot },
      { name: "Statistical Modeling", level: "80%", icon: FaChartLine },
    ]
  }
];

export default function Skills() {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    mass: 0.6,
    restDelta: 0.001
  });

  const x = useTransform(smoothProgress, [0, 1], ["0%", "-68%"]);
  
  const pathLength = useTransform(smoothProgress, [0, 0.98], [0.08, 1]);

  return (
    <section 
      id="skills" 
      ref={containerRef} 
      className="relative h-[320vh] bg-[#050806]"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden px-4 sm:px-8 lg:px-16 py-8 sm:py-10 select-none">
        
        <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] bg-[#00FF88]/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-[380px] h-[380px] bg-[#00FF88]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full z-20">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#1E2A23] pb-4">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-['Space_Grotesk'] text-[#EAF6EF]">
                Skill <span className="text-[#00FF88]">Evolution</span> Wave
              </h2>
            </div>
            
            <div className="flex items-center gap-3 font-mono text-xs text-[#A7C0B2]">
              <div className="w-28 sm:w-40 h-1.5 bg-[#131d16] rounded-full overflow-hidden border border-[#1E2A23]">
                <motion.div 
                  className="h-full bg-gradient-to-r from-[#00FF88]/40 via-[#00FF88] to-[#00FF88]"
                  style={{ scaleX: smoothProgress, transformOrigin: "0%" }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="relative w-full my-auto z-10 overflow-visible py-6">
          
          <motion.div 
            style={{ x }} 
            className="flex gap-16 sm:gap-28 md:gap-36 items-center w-max pr-48 relative"
          >
            <svg 
              className="absolute top-1/2 -translate-y-1/2 left-0 w-[2600px] h-[280px] pointer-events-none z-0 overflow-visible"
              viewBox="0 0 2600 280"
              fill="none"
            >
              <defs>
                <filter id="laserGlowWide" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient id="neonLaserGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00FF88" stopOpacity="0.7" />
                  <stop offset="50%" stopColor="#00FF88" stopOpacity="1" />
                  <stop offset="100%" stopColor="#00FF88" stopOpacity="0.7" />
                </linearGradient>
              </defs>

              <path 
                d="M 60 140 C 450 15, 900 265, 1350 140 C 1800 15, 2250 265, 2550 140" 
                stroke="#1E2A23" 
                strokeWidth="2.5" 
                strokeDasharray="5 7"
                fill="none"
              />

              <motion.path 
                d="M 60 140 C 450 15, 900 265, 1350 140 C 1800 15, 2250 265, 2550 140" 
                stroke="url(#neonLaserGrad)" 
                strokeWidth="3" 
                fill="none"
                filter="url(#laserGlowWide)"
                style={{ pathLength }}
              />

              <circle cx="210" cy="95" r="5" fill="#00FF88" filter="url(#laserGlowWide)" />
              <circle cx="210" cy="95" r="14" stroke="#00FF88" strokeWidth="1.5" strokeDasharray="3 3" fill="none" opacity="0.6" className="animate-spin" style={{ transformOrigin: "210px 95px" }} />

              <circle cx="1350" cy="140" r="5" fill="#00FF88" filter="url(#laserGlowWide)" />
              <circle cx="1350" cy="140" r="14" stroke="#00FF88" strokeWidth="1.5" strokeDasharray="3 3" fill="none" opacity="0.6" className="animate-spin" style={{ transformOrigin: "1350px 140px" }} />

              <circle cx="2490" cy="95" r="5" fill="#00FF88" filter="url(#laserGlowWide)" />
              <circle cx="2490" cy="95" r="14" stroke="#00FF88" strokeWidth="1.5" strokeDasharray="3 3" fill="none" opacity="0.6" className="animate-spin" style={{ transformOrigin: "2490px 95px" }} />
            </svg>

            {phases.map((phase) => (
              <motion.div 
                key={phase.id}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="w-[84vw] sm:w-[390px] md:w-[420px] shrink-0 p-5 sm:p-6 rounded-2xl bg-[#0a100c]/90 border border-[#1E2A23] backdrop-blur-xl relative overflow-hidden flex flex-col justify-between shadow-[0_15px_45px_rgba(0,0,0,0.65)] group hover:border-[#00FF88]/50 transition-colors z-10"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00FF88] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

                <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#00FF88]/30 group-hover:border-[#00FF88] transition-colors pointer-events-none" />
                <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#00FF88]/30 group-hover:border-[#00FF88] transition-colors pointer-events-none" />
                <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#00FF88]/30 group-hover:border-[#00FF88] transition-colors pointer-events-none" />
                <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#00FF88]/30 group-hover:border-[#00FF88] transition-colors pointer-events-none" />

                <div className="absolute -top-12 -right-12 w-36 h-36 bg-[#00FF88]/10 rounded-full blur-2xl pointer-events-none group-hover:bg-[#00FF88]/20 transition-all duration-300" />

                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-[#00FF88]/10 text-[#00FF88] text-[10px] font-mono font-bold tracking-wider border border-[#00FF88]/20">
                        {phase.phaseTag}
                      </span>
                      <span className="text-[10px] font-mono text-[#A7C0B2]/60 uppercase tracking-wider">
                        {phase.category}
                      </span>
                    </div>

                    <span className="text-3xl font-['Anton'] text-[#1E2A23] group-hover:text-[#00FF88]/30 transition-colors">
                      {phase.id}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#EAF6EF] font-['Space_Grotesk'] leading-tight mb-1">
                    {phase.title}
                  </h3>
                  
                  <p className="text-[#A7C0B2] text-xs font-['Space_Grotesk'] leading-relaxed mb-4 line-clamp-2">
                    {phase.tagline}
                  </p>
                </div>

                <div className="space-y-2.5 pt-3 border-t border-[#1E2A23]/80">
                  {phase.skills.map((skill, sIdx) => {
                    const SkillIcon = skill.icon;
                    return (
                      <div key={sIdx} className="space-y-1 group/skill">
                        <div className="flex items-center justify-between text-xs font-['Space_Grotesk']">
                          <span className="flex items-center gap-2 text-[#EAF6EF]/90 group-hover/skill:text-[#00FF88] transition-colors">
                            <SkillIcon className="text-[#00FF88] text-xs shrink-0 group-hover/skill:scale-110 transition-transform" />
                            <span className="text-xs">{skill.name}</span>
                          </span>
                          <span className="font-mono text-[#A7C0B2] text-[10px]">
                            {skill.level}
                          </span>
                        </div>
                        
                        <div className="h-1 w-full bg-[#131d16] rounded-full overflow-hidden relative">
                          <div 
                            className="h-full bg-gradient-to-r from-[#00FF88]/40 via-[#00FF88] to-[#00FF88] rounded-full transition-all duration-500 group-hover/skill:shadow-[0_0_8px_#00FF88]"
                            style={{ 
                              width: skill.level.includes("(") 
                                ? skill.level.split("%")[0] + "%" 
                                : skill.level 
                            }} 
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto w-full z-20 flex items-center justify-between text-[11px] font-mono text-[#A7C0B2]/60 pt-2 border-t border-[#1E2A23]/40">
        </div>

      </div>
    </section>
  );
}