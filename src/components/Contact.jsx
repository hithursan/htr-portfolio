import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaPaperPlane, 
  FaCheckCircle, 
  FaExclamationCircle,
  FaSpinner,
  FaLinkedin,
  FaGithub
} from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
        access_key: accessKey,
        name: formData.name,
        email: formData.email,
        replyto: formData.email, 
        subject: `[Portfolio Inquiry] ${formData.subject || 'New Message from Client'}`,
        message: formData.message,
        from_name: "Hithursan Portfolio Dispatcher", 
        })
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setStatusMessage("Message sent successfully! I'll get back to you shortly.");
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setStatusMessage(result.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      setStatus('error');
      setStatusMessage("Network error. Please check your connection and try again.");
    }
  };

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      <div className="absolute top-1/2 -left-32 w-96 h-96 bg-[#00FF88]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-96 h-96 bg-[#00FF88]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="text-center md:text-left mb-16">
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold font-['Space_Grotesk'] text-[#EAF6EF]"
        >
          Let's Build Something <span className="text-[#00FF88]">Intelligent</span>
        </motion.h2>
        <p className="text-[#A7C0B2] text-sm sm:text-base mt-3 max-w-2xl font-['Space_Grotesk']">
          Have an automation requirement, an AI project, or looking for an intern? Drop a message directly to my inbox.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#0a100c]/80 border border-[#1E2A23] backdrop-blur-xl relative overflow-hidden flex flex-col justify-between"
        >
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00FF88]/50 to-transparent pointer-events-none" />

          <div>
            <h3 className="text-xl font-bold text-[#EAF6EF] mb-2 font-['Space_Grotesk'] flex items-center gap-2">
              <FaEnvelope className="text-[#00FF88]" /> Send Direct Message
            </h3>
            <p className="text-xs text-[#A7C0B2] font-mono mb-6">
              // Dispatches straight to htr.hithursan@gmail.com
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-[#A7C0B2]">YOUR NAME *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl bg-[#050806] border border-[#1E2A23] focus:border-[#00FF88] text-[#EAF6EF] text-sm outline-none transition-all placeholder:text-[#A7C0B2]/30 font-['Space_Grotesk']"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-[#A7C0B2]">YOUR EMAIL *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#050806] border border-[#1E2A23] focus:border-[#00FF88] text-[#EAF6EF] text-sm outline-none transition-all placeholder:text-[#A7C0B2]/30 font-['Space_Grotesk']"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-[#A7C0B2]">SUBJECT</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Internship Opportunity / n8n Workflow"
                  className="w-full px-4 py-3 rounded-xl bg-[#050806] border border-[#1E2A23] focus:border-[#00FF88] text-[#EAF6EF] text-sm outline-none transition-all placeholder:text-[#A7C0B2]/30 font-['Space_Grotesk']"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-[#A7C0B2]">MESSAGE *</label>
                <textarea
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hey Hithursan, I'd like to talk about..."
                  className="w-full px-4 py-3 rounded-xl bg-[#050806] border border-[#1E2A23] focus:border-[#00FF88] text-[#EAF6EF] text-sm outline-none transition-all placeholder:text-[#A7C0B2]/30 font-['Space_Grotesk'] resize-none"
                />
              </div>

              {/* Status Alert */}
              {status === 'success' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  className="p-3 rounded-xl bg-[#00FF88]/10 border border-[#00FF88]/30 text-[#00FF88] text-xs font-mono flex items-center gap-2"
                >
                  <FaCheckCircle className="text-sm shrink-0" />
                  <span>{statusMessage}</span>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono flex items-center gap-2"
                >
                  <FaExclamationCircle className="text-sm shrink-0" />
                  <span>{statusMessage}</span>
                </motion.div>
              )}

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={status === 'loading'}
                whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
                whileTap={{ scale: status === 'loading' ? 1 : 0.98 }}
                className={`w-full py-3.5 px-6 rounded-xl font-mono text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                  status === 'loading' 
                    ? 'bg-[#1E2A23] text-[#A7C0B2] cursor-not-allowed'
                    : 'bg-[#00FF88] text-[#050806] hover:bg-[#00e67a] shadow-[0_0_20px_rgba(0,255,136,0.25)] hover:shadow-[0_0_30px_rgba(0,255,136,0.4)]'
                }`}
              >
                {status === 'loading' ? (
                  <>
                    <FaSpinner className="animate-spin text-sm" />
                    <span>TRANSMITTING MESSAGE...</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="text-xs" />
                    <span>SEND MESSAGE</span>
                  </>
                )}
              </motion.button>
            </form>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-5 space-y-4 flex flex-col justify-between"
        >
          <div className="space-y-3">
            <a 
              href="mailto:htr.hithursan@gmail.com"
              className="p-4 rounded-2xl bg-[#0a100c]/80 border border-[#1E2A23] hover:border-[#00FF88]/40 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#00FF88]/10 text-[#00FF88] border border-[#00FF88]/20">
                  <FaEnvelope className="text-sm" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-[#A7C0B2]/60 uppercase">Direct Email</div>
                  <div className="text-sm font-bold text-[#EAF6EF] group-hover:text-[#00FF88] transition-colors font-mono">
                    htr.hithursan@gmail.com
                  </div>
                </div>
              </div>
              <span className="text-xs text-[#00FF88] font-mono">↗</span>
            </a>

            {/* Location Card */}
            <div className="p-4 rounded-2xl bg-[#0a100c]/80 border border-[#1E2A23] flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#00FF88]/10 text-[#00FF88] border border-[#00FF88]/20">
                <FaMapMarkerAlt className="text-sm" />
              </div>
              <div>
                <div className="text-[10px] font-mono text-[#A7C0B2]/60 uppercase">Location</div>
                <div className="text-sm font-bold text-[#EAF6EF] font-['Space_Grotesk']">
                  Batticaloa, Eastern Province, Sri Lanka
                </div>
              </div>
            </div>

            {/* Socials Quick Strip */}
            <div className="grid grid-cols-2 gap-3">
              <a 
                href="https://linkedin.com/in/hithursan" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-[#0a100c]/80 border border-[#1E2A23] hover:border-[#00FF88]/40 transition-all flex items-center justify-center gap-2 group text-xs font-mono text-[#EAF6EF]"
              >
                <FaLinkedin className="text-sm text-[#00FF88]" />
                <span className="group-hover:text-[#00FF88] transition-colors">LinkedIn ↗</span>
              </a>

              <a 
                href="https://github.com/hithursan" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-[#0a100c]/80 border border-[#1E2A23] hover:border-[#00FF88]/40 transition-all flex items-center justify-center gap-2 group text-xs font-mono text-[#EAF6EF]"
              >
                <FaGithub className="text-sm text-[#00FF88]" />
                <span className="group-hover:text-[#00FF88] transition-colors">GitHub ↗</span>
              </a>
            </div>
          </div>

          <div className="p-2 rounded-2xl bg-[#0a100c]/80 border border-[#1E2A23] relative overflow-hidden h-56 sm:h-64">
            <iframe
              title="Batticaloa Region Map"
              src="https://maps.google.com/maps?q=Batticaloa,%20Eastern%20Province,%20Sri%20Lanka&t=&z=11&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full rounded-xl filter invert-[90%] hue-rotate-[180deg] brightness-[85%] contrast-[120%] grayscale-[25%]"
              loading="lazy"
              style={{ border: 0 }}
            />
            <div className="absolute inset-0 rounded-2xl pointer-events-none shadow-[inset_0_0_30px_rgba(5,8,6,0.9)]" />
          </div>

        </motion.div>

      </div>
    </section>
  );
}