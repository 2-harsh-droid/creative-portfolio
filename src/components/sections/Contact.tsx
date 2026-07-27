"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import Magnetic from "../ui/Magnetic";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [budget, setBudget] = useState("$10k — $25k");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const budgets = ["< $10k", "$10k — $25k", "$25k — $50k", "$50k+"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setErrorMsg("Please fill out all required fields.");
      return;
    }
    setErrorMsg("");
    setIsSubmitting(true);

    // Simulate mock premium api submission
    await new Promise((resolve) => setTimeout(resolve, 1800));

    setIsSubmitting(false);
    setSubmitSuccess(true);
  };

  return (
    <section id="contact" className="py-20 md:py-36 px-6 md:px-16 bg-[#050505] relative overflow-hidden">
      {/* Background glow blob */}
      <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-accent-secondary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-end mb-16 md:mb-24 border-b border-white/5 pb-8">
          <div className="flex flex-col text-left gap-2">
            <span className="text-xs uppercase tracking-widest text-accent font-semibold">
              05 / GET IN TOUCH
            </span>
            <h2 className="font-display font-black text-4xl md:text-7xl tracking-tighter text-white">
              CONNECT
            </h2>
          </div>
          <p className="hidden md:block text-sm text-muted max-w-[320px] text-right">
            Let&apos;s co-create something remarkable. Reach out for collaboration or consulting slots.
          </p>
        </div>

        {/* Dual Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start">
          {/* Left Column: Big typography & Info */}
          <div className="lg:col-span-5 flex flex-col gap-8 text-left">
            <h3 className="font-display font-black text-3xl md:text-5xl tracking-tight text-white leading-tight">
              LET&apos;S BUILD SOMETHING <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-secondary">
                REMARKABLE.
              </span>
            </h3>

            <p className="text-sm md:text-base text-muted leading-relaxed font-sans max-w-[380px]">
              Ready to elevate your digital presence? Send an outline of your objectives, timeline, and scope. I generally respond within 24 hours.
            </p>

            <div className="flex flex-col gap-4 border-t border-white/5 pt-8 mt-4 font-sans text-sm">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] tracking-widest text-muted uppercase">Email Direct</span>
                <a
                  href="mailto:alex@rivers.dev"
                  data-cursor="hover"
                  className="text-white hover:text-accent font-medium transition-colors w-max"
                >
                  alex@rivers.dev
                </a>
              </div>
              <div className="flex flex-col gap-1 mt-2">
                <span className="text-[10px] tracking-widest text-muted uppercase">Location</span>
                <span className="text-white font-medium">Brooklyn, New York</span>
              </div>
            </div>
          </div>

          {/* Right Column: Custom Interactive Form */}
          <div className="lg:col-span-7 w-full p-8 md:p-12 rounded-3xl bg-[#0e0e0e] border border-white/5 relative glass-card">
            
            <AnimatePresence mode="wait">
              {!submitSuccess ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-8 text-left w-full pointer-events-auto"
                >
                  {/* Validation Error Alert */}
                  {errorMsg && (
                    <div className="p-4 rounded-xl bg-red-950/20 border border-red-900/30 flex items-center gap-3 text-red-400 text-xs font-sans">
                      <AlertCircle size={16} />
                      {errorMsg}
                    </div>
                  )}

                  {/* Name Input */}
                  <div className="flex flex-col gap-2 relative group w-full">
                    <label className="text-[10px] tracking-widest text-muted group-focus-within:text-accent transition-colors uppercase">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Jane Doe"
                      className="bg-transparent border-b border-white/10 group-focus-within:border-accent text-white text-sm py-2 focus:outline-none focus:border-accent transition-colors w-full placeholder-white/15"
                      required
                    />
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col gap-2 relative group w-full">
                    <label className="text-[10px] tracking-widest text-muted group-focus-within:text-accent transition-colors uppercase">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. jane@domain.com"
                      className="bg-transparent border-b border-white/10 group-focus-within:border-accent text-white text-sm py-2 focus:outline-none focus:border-accent transition-colors w-full placeholder-white/15"
                      required
                    />
                  </div>

                  {/* Budget Selector */}
                  <div className="flex flex-col gap-3 w-full">
                    <label className="text-[10px] tracking-widest text-muted uppercase">
                      Estimated Project Budget
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {budgets.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudget(b)}
                          className={`py-2.5 px-2 rounded-xl text-[10px] font-mono tracking-wider transition-all duration-300 border focus:outline-none ${
                            budget === b
                              ? "bg-white text-black border-white font-bold"
                              : "bg-white/[0.02] text-white/70 border-white/5 hover:border-white/15"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="flex flex-col gap-2 relative group w-full">
                    <label className="text-[10px] tracking-widest text-muted group-focus-within:text-accent transition-colors uppercase">
                      Project Details *
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me briefly about the project goals, deliverables, and targets..."
                      rows={4}
                      className="bg-transparent border-b border-white/10 group-focus-within:border-accent text-white text-sm py-2 focus:outline-none focus:border-accent transition-colors w-full resize-none placeholder-white/15"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-end pt-4">
                    <Magnetic>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        data-cursor="hover"
                        className="px-8 py-4 rounded-full bg-white hover:bg-accent text-black font-semibold text-xs uppercase tracking-widest flex items-center gap-2.5 transition-colors duration-300 disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Inquiry
                            <Send size={12} />
                          </>
                        )}
                      </button>
                    </Magnetic>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center gap-6"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="w-16 h-16 rounded-full bg-accent/10 border border-accent flex items-center justify-center text-accent"
                  >
                    <CheckCircle2 size={32} />
                  </motion.div>

                  <div className="flex flex-col gap-2">
                    <h4 className="font-display font-bold text-2xl text-white">
                      Inquiry Received!
                    </h4>
                    <p className="text-xs text-muted max-w-[280px] font-sans leading-relaxed">
                      Thank you for reaching out, {name.split(" ")[0]}. I have logged your message and will review the details shortly.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setSubmitSuccess(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="text-[10px] font-mono uppercase tracking-widest text-accent hover:text-white transition-colors underline pt-4"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
