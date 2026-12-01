import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaReact, 
  FaNodeJs, 
  FaPython, 
  FaGitAlt, 
  FaDatabase, 
  FaAws, 
  FaMicrosoft,
  FaGraduationCap, 
  FaAward, 
  FaCheckCircle, 
  FaDownload,
  FaExternalLinkAlt,
  FaProjectDiagram
} from 'react-icons/fa';
import { 
  SiTailwindcss, 
  SiJavascript, 
  SiTypescript, 
  SiNextdotjs, 
  SiFastapi, 
  SiPandas, 
  SiNumpy, 
  SiScikitlearn, 
  SiPytorch 
} from 'react-icons/si';

const techStack = [
  { name: "Python", icon: FaPython, color: "#3776AB", category: "Language" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E", category: "Language" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6", category: "Language" },
  { name: "SQL", icon: FaDatabase, color: "#00FF88", category: "Database" },
  { name: "React", icon: FaReact, color: "#61DAFB", category: "Frontend" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF", category: "Frontend" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", category: "Frontend" },
  { name: "Node.js", icon: FaNodeJs, color: "#339933", category: "Backend" },
  { name: "FastAPI", icon: SiFastapi, color: "#009688", category: "Backend" },
  { name: "n8n Automation", icon: FaProjectDiagram, color: "#FF6584", category: "AI & Tools" },
  { name: "Pandas", icon: SiPandas, color: "#150458", category: "Data Science" },
  { name: "NumPy", icon: SiNumpy, color: "#013243", category: "Data Science" },
  { name: "Scikit-Learn", icon: SiScikitlearn, color: "#F7931E", category: "AI & ML" },
  { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C", category: "AI & ML" },
  { name: "Azure", icon: FaMicrosoft, color: "#0089D6", category: "Cloud" },
  { name: "AWS", icon: FaAws, color: "#FF9900", category: "Cloud" },
];

const certifications = [
  {
    title: "Foundations of Cybersecurity",
    issuer: "Google",
    date: "2024",
    link: "https://lnkd.in/p/gftPDPUG"
  },
  {
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    date: "2024",
    link: "https://lnkd.in/p/gT5uffgn"
  },
  {
    title: "Python Data Analysis Nanodegree",
    issuer: "Udacity × Accenture",
    date: "2024",
    link: "https://lnkd.in/p/gQKkG-_W"
  },
  {
    title: "Microsoft Learn AI & ML Ambassador",
    issuer: "Microsoft MLSA",
    date: "2024",
    link: "https://lnkd.in/p/ggAsZn2s"
  },
  {
    title: "SQL (Advanced) Certification",
    issuer: "HackerRank",
    date: "2023",
    link: "https://www.hackerrank.com/certificates"
  },
  {
    title: "Python (Basic & Intermediate)",
    issuer: "HackerRank",
    date: "2023",
    link: "https://lnkd.in/p/gtTJ9fDR"
  }
];

export default function About() {
  return (
    <section id="about" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#00FF88]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-96 h-96 bg-[#00FF88]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="text-center md:text-left mb-16">
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold font-['Space_Grotesk'] text-[#EAF6EF]"
        >
          Engineering Intelligent <span className="text-[#00FF88]">Systems</span> & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF88] to-[#00aa5a]">Automations</span>
        </motion.h2>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0a100c]/80 border border-[#1E2A23] backdrop-blur-xl relative overflow-hidden group hover:border-[#00FF88]/40 transition-all duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#00FF88]/5 rounded-full blur-2xl pointer-events-none group-hover:bg-[#00FF88]/10 transition-colors" />
            
            <h3 className="text-xl font-bold text-[#EAF6EF] mb-4 font-['Space_Grotesk'] flex items-center gap-2">
              <span className="text-[#00FF88]">01.</span> Who I Am
            </h3>
            
            <p className="text-[#A7C0B2] leading-relaxed text-sm sm:text-base font-['Space_Grotesk'] mb-4">
              I am a <span className="text-[#EAF6EF] font-semibold">BICT (Hons) Undergraduate</span> at Uva Wellassa University of Sri Lanka with a sharp focus on <span className="text-[#00FF88]">AI integration, workflow automation, and Data Science</span>.
            </p>
            
            <p className="text-[#A7C0B2] leading-relaxed text-sm sm:text-base font-['Space_Grotesk'] mb-6">
              I bridge the gap between traditional web engineering and autonomous AI systems. Whether architecting n8n multi-agent pipelines, training predictive ML models, or crafting high-fidelity React interfaces, I optimize for real-world impact and reliability.
            </p>

          
          </div>

          <div className="p-6 rounded-2xl bg-[#0a100c]/80 border border-[#1E2A23] backdrop-blur-xl relative overflow-hidden group hover:border-[#00FF88]/30 transition-all">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#00FF88]/10 border border-[#00FF88]/20 text-[#00FF88] shrink-0">
                <FaGraduationCap className="text-2xl" />
              </div>
              <div>
                <span className="text-xs font-mono text-[#00FF88] uppercase tracking-wider">Education</span>
                <h4 className="text-base font-bold text-[#EAF6EF] font-['Space_Grotesk'] mt-0.5">
                  Bachelor of Information & Communication Technology (BICT Hons)
                </h4>
                <p className="text-xs text-[#A7C0B2] mt-1 font-['Space_Grotesk']">
                  Uva Wellassa University of Sri Lanka
                </p>
                <div className="inline-block mt-3 px-2.5 py-0.5 rounded-md bg-[#131d16] text-[#A7C0B2] text-xs font-mono border border-[#1E2A23]">
                  2022 — Present • Full-time
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="p-6 sm:p-8 rounded-2xl bg-[#0a100c]/80 border border-[#1E2A23] backdrop-blur-xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-[#EAF6EF] font-['Space_Grotesk'] flex items-center gap-2">
                <span className="text-[#00FF88]">02.</span> Core Arsenal
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {techStack.map((tech, idx) => {
                const IconComponent = tech.icon;
                return (
                  <motion.div 
                    key={idx}
                    whileHover={{ y: -3, scale: 1.03 }}
                    className="p-3 rounded-xl bg-[#050806]/80 border border-[#1E2A23] hover:border-[#00FF88]/40 transition-all flex flex-col items-center justify-center text-center gap-2 group cursor-pointer"
                  >
                    <IconComponent className="text-2xl transition-transform group-hover:scale-110" style={{ color: tech.color }} />
                    <div>
                      <div className="text-xs font-bold text-[#EAF6EF] group-hover:text-[#00FF88] transition-colors">{tech.name}</div>
                      <div className="text-[10px] font-mono text-[#A7C0B2]/60">{tech.category}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#0a100c]/80 border border-[#1E2A23] backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#EAF6EF] font-['Space_Grotesk'] flex items-center gap-2">
                <FaAward className="text-[#00FF88]" /> Verified Certifications
              </h3>
             
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {certifications.map((cert, idx) => (
                <motion.a 
                  key={idx}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02, x: 2 }}
                  className="p-3 rounded-xl bg-[#050806]/60 border border-[#1E2A23] hover:border-[#00FF88]/40 transition-all flex items-start justify-between gap-3 group"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <FaCheckCircle className="text-[#00FF88] text-xs shrink-0" />
                      <span className="text-xs font-bold text-[#EAF6EF] group-hover:text-[#00FF88] transition-colors line-clamp-1">
                        {cert.title}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#A7C0B2] font-['Space_Grotesk'] pl-4">
                      {cert.issuer} • <span className="font-mono text-[#A7C0B2]/70">{cert.date}</span>
                    </div>
                  </div>
                  <FaExternalLinkAlt className="text-xs text-[#A7C0B2]/40 group-hover:text-[#00FF88] shrink-0 mt-1 transition-colors" />
                </motion.a>
              ))}
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}