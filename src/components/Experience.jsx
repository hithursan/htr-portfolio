import { motion } from "framer-motion";
import { FaUsers, FaChalkboardTeacher } from "react-icons/fa";

const EXPERIENCES = [
  {
    role: "Committee Member",
    organization: "i Club, Uva Wellassa University",
    period: "2025 / 2026 Term",
    icon: FaUsers,
    description:
      "Collaborate with the Executive Committee to plan and execute club activities, coordinate student workshops, and support tech initiatives within the university.",
    highlight: "Leadership & Community",
  },
  {
    role: "Session Presenter",
    organization: "Microsoft Student Ambassadors",
    period: "June 2024",
    icon: FaChalkboardTeacher,
    description:
      "Presented in the workshop 'Exploring Machine Learning: From Notebook Coding to Azure Automated ML', covering ML fundamentals, regression, the ML lifecycle pipeline, and a hands-on Azure Automated ML demo.",
    highlight: "ML & Cloud Workshop",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: "#050806" }}
    >
      <div
        className="mx-auto"
        style={{
          maxWidth: "1200px",
          paddingTop: "clamp(60px, 8vw, 100px)",
          paddingBottom: "clamp(60px, 8vw, 100px)",
          paddingLeft: "24px",
          paddingRight: "24px",
        }}
      >
        <div className="mb-12">

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-bold mb-3"
            style={{ color: "#EAF6EF", fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Experience & Roles
          </motion.h2>

          <p className="text-sm sm:text-base text-[#A7C0B2] max-w-xl">
            Community leadership, technical mentorship, and knowledge sharing in university & ambassador programs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIENCES.map((exp, index) => {
            const Icon = exp.icon;
            return (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="group relative rounded-3xl p-6 sm:p-8 border flex flex-col justify-between transition-all duration-300"
                style={{
                  backgroundColor: "rgba(10, 16, 12, 0.65)",
                  borderColor: "#1E2A23",
                  backdropFilter: "blur(12px)",
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(0, 255, 136, 0.45)";
                  e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,0,0,0.5), 0 0 20px rgba(0,255,136,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#1E2A23";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-11 h-11 rounded-2xl flex items-center justify-center border" style={{ backgroundColor: "rgba(0, 255, 136, 0.08)", borderColor: "#1E2A23", color: "#00FF88" }}>
                      <Icon size={18} />
                    </span>
                    <span className="text-xs font-mono px-3 py-1 rounded-full border border-[#1E2A23] text-[#A7C0B2]">
                      {exp.period}
                    </span>
                  </div>

                  <span className="text-xs uppercase font-mono tracking-wider text-[#00FF88] block mb-1">
                    {exp.organization}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#EAF6EF] mb-3">
                    {exp.role}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#A7C0B2] mb-6">
                    {exp.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1E2A23] flex items-center justify-between">
                  <span className="text-xs font-mono text-[#00FF88]">
                    # {exp.highlight}
                  </span>
                  <span className="text-xs text-[#A7C0B2]">UWU Campus</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}