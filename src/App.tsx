import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Phone, 
  MessageSquare, 
  Calendar, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Zap, 
  DollarSign, 
  ArrowRight, 
  Menu, 
  X, 
  Star,
  Play,
  ChevronRight,
  Send,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { GoogleGenAI } from "@google/genai";
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'ROI Calculator', href: '#roi' },
    { name: 'Demo', href: '#demo' },
    { name: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      isScrolled ? "glass py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-teal rounded-lg flex items-center justify-center font-bold text-brand-navy text-2xl">S</div>
          <span className="text-2xl font-extrabold tracking-tighter">
            Suvion<span className="text-brand-teal">Ops</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => scrollToSection(e, link.href)}
              className="text-sm font-medium text-brand-text-secondary hover:text-brand-teal transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary py-2 px-6 text-sm"
          >
            Book a Free Demo
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass border-t border-white/10 flex flex-col p-6 gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-lg font-medium text-brand-text-secondary hover:text-brand-teal"
              >
                {link.name}
              </a>
            ))}
            <button 
              onClick={() => {
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                setIsMobileMenuOpen(false);
              }}
              className="btn-primary w-full"
            >
              Book a Free Demo
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-teal/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand-purple/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-brand-teal/30 text-brand-teal text-sm font-bold mb-8"
        >
          <span>🦷</span> Built Exclusively for Dental Clinics
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight"
        >
          Your Dental Clinic Deserves a <br />
          <span className="text-gradient">Receptionist That Never Sleeps</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl text-brand-text-secondary max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          SuvionOps deploys AI Voice Receptionists, Patient Recall Assistants, and Booking Automation that runs 24/7 — so your team focuses on patients, not phones.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button 
            onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary flex items-center gap-2 w-full sm:w-auto"
          >
            See How It Works <ArrowRight size={18} />
          </button>
          <button 
            onClick={() => document.querySelector('#roi')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary w-full sm:w-auto"
          >
            Calculate My Revenue Loss
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-white/10"
        >
          {[
            { icon: <ShieldCheck className="text-brand-teal" />, text: "HIPAA Compliant" },
            { icon: <Zap className="text-brand-teal" />, text: "Live in 48 Hours" },
            { icon: <CheckCircle2 className="text-brand-teal" />, text: "500+ Dental Clinics" },
            { icon: <DollarSign className="text-brand-teal" />, text: "No Setup Fee" },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-center gap-2 text-sm font-semibold text-brand-text-secondary">
              {item.icon} {item.text}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Problem = () => {
  return (
    <section className="py-24 bg-brand-navy-alt">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl mb-4">Every Missed Call Is a Patient <br /> Walking to Your Competitor</h2>
          <p className="text-brand-text-secondary max-w-2xl mx-auto">The numbers don't lie. Missed calls are the silent killer of dental practice growth.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {[
            { icon: <Phone className="text-red-500" />, title: "62% of dental calls", desc: "go unanswered during peak hours when staff is busy." },
            { icon: <AlertCircle className="text-orange-500" />, title: "Patients call the next clinic", desc: "if they can't reach you immediately. Loyalty is lost in seconds." },
            { icon: <TrendingUp className="text-red-400" />, title: "$30,000+ per year", desc: "is lost by the average dental practice to missed calls alone." },
          ].map((card, i) => (
            <motion.div 
              key={i}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card border-red-500/10"
            >
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-6">
                {card.icon}
              </div>
              <h3 className="text-xl mb-3">{card.title}</h3>
              <p className="text-brand-text-secondary leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-xl font-bold">
            SuvionOps fixes all three — <span className="text-brand-teal">automatically.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

const ServiceSection = ({ title, subtitle, description, features, children, id }: any) => {
  return (
    <section id={id} className="py-24 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -50 }}
            viewport={{ once: true }}
          >
            <h2 className="text-brand-teal font-bold mb-2 uppercase tracking-widest text-sm">{title}</h2>
            <h3 className="text-4xl md:text-5xl mb-6">{subtitle}</h3>
            <p className="text-brand-text-secondary text-lg mb-8 leading-relaxed">
              {description}
            </p>
            <div className="grid sm:grid-cols-1 gap-4 mb-8">
              {features.map((f: any, i: number) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 rounded-full bg-brand-teal/20 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={14} className="text-brand-teal" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{f.title}</h4>
                    <p className="text-sm text-brand-text-secondary">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              Get Started
            </button>
          </motion.div>
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 50 }}
            viewport={{ once: true }}
            className="relative"
          >
            {children}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ROICalculator = () => {
  const [calls, setCalls] = useState(40);
  const [missedRate, setMissedRate] = useState(35);
  const [newValue, setNewValue] = useState(1500);
  const [recallValue, setRecallValue] = useState(400);
  const [workingDays, setWorkingDays] = useState(22);

  const missedPerMonth = Math.round(calls * (missedRate / 100) * workingDays);
  // Assume 20% of missed calls are new patients, 80% are existing/recall
  const monthlyLoss = Math.round(
    (missedPerMonth * 0.2 * newValue) + (missedPerMonth * 0.8 * recallValue)
  );
  const annualLoss = monthlyLoss * 12;
  const recovered = Math.round(monthlyLoss * 0.85);

  return (
    <section id="roi" className="py-24 bg-brand-navy-alt">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl mb-4">Find Out How Much Revenue <br /> You're Leaving on the Table</h2>
          <p className="text-brand-text-secondary">Most dental clinics are shocked by this number.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="glass-card space-y-8">
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-bold">Daily Inbound Calls</label>
                <span className="text-brand-teal font-bold">{calls}</span>
              </div>
              <input 
                type="range" min="5" max="150" value={calls} 
                onChange={(e) => setCalls(parseInt(e.target.value))}
                className="w-full accent-brand-teal"
              />
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm font-bold">% of Calls Missed (Staff Busy)</label>
                <span className="text-brand-teal font-bold">{missedRate}%</span>
              </div>
              <input 
                type="range" min="10" max="80" value={missedRate} 
                onChange={(e) => setMissedRate(parseInt(e.target.value))}
                className="w-full accent-brand-teal"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold mb-2">New Patient Value ($)</label>
                <input 
                  type="number" value={newValue} 
                  onChange={(e) => setNewValue(parseInt(e.target.value) || 0)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:outline-none focus:border-brand-teal"
                />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Recall Patient Value ($)</label>
                <input 
                  type="number" value={recallValue} 
                  onChange={(e) => setRecallValue(parseInt(e.target.value) || 0)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:outline-none focus:border-brand-teal"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold mb-2">Working Days Per Month</label>
              <input 
                type="number" value={workingDays} 
                onChange={(e) => setWorkingDays(parseInt(e.target.value) || 0)}
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:outline-none focus:border-brand-teal"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="glass-card text-center">
              <p className="text-brand-text-secondary text-sm mb-2">Missed Calls/Month</p>
              <p className="text-4xl font-bold text-brand-teal">{missedPerMonth}</p>
            </div>
            <div className="glass-card text-center">
              <p className="text-brand-text-secondary text-sm mb-2">Monthly Revenue Lost</p>
              <p className="text-4xl font-bold text-red-400">${monthlyLoss.toLocaleString()}</p>
            </div>
            <div className="glass-card text-center sm:col-span-2 border-brand-purple/30">
              <p className="text-brand-text-secondary text-sm mb-2">Annual Revenue at Risk</p>
              <p className="text-5xl font-extrabold text-brand-purple">${annualLoss.toLocaleString()}</p>
            </div>
            <div className="glass-card text-center sm:col-span-2 border-brand-teal/50 bg-brand-teal/5">
              <p className="text-brand-teal text-sm font-bold mb-2">Estimated Revenue Recovered with SuvionOps</p>
              <p className="text-6xl font-extrabold text-brand-teal animate-glow">${recovered.toLocaleString()}</p>
              <p className="text-brand-text-secondary text-xs mt-4 italic">Based on 85% capture rate</p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <button 
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary text-xl px-12"
          >
            Recover This Revenue → Book Your Free Demo
          </button>
        </div>
      </div>
    </section>
  );
};

const LiveDemo = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'flow'>('chat');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', text: string }[]>([
    { role: 'ai', text: "Hello! I'm Aria, your AI dental receptionist. How can I help you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;
    
    const userMsg = { role: 'user' as const, text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { role: 'user', parts: [{ text: `System Instruction: You are a friendly, professional AI receptionist for a dental clinic. Your name is Aria. Help the user book an appointment, answer questions about dental services, handle insurance queries, and collect their contact info. Keep responses concise and warm. Always try to guide the conversation toward booking an appointment. User says: ${text}` }] }
        ],
      });
      
      const aiMsg = { role: 'ai' as const, text: response.text || "I'm sorry, I'm having trouble connecting right now. Please try again." };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', text: "I'm sorry, I'm having trouble connecting right now. Please try again." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const promptChips = ["Book an appointment", "What are your hours?", "Do you take insurance?", "I have a toothache"];

  return (
    <section id="demo" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl mb-4">Try Our AI Receptionist — Right Now</h2>
          <p className="text-brand-text-secondary">This is exactly what your patients experience when they call after hours.</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="flex gap-2 mb-6 p-1 glass rounded-xl w-fit mx-auto">
            <button 
              onClick={() => setActiveTab('chat')}
              className={cn("px-6 py-2 rounded-lg font-bold transition-all", activeTab === 'chat' ? "bg-brand-teal text-brand-navy" : "text-brand-text-secondary hover:text-white")}
            >
              💬 Chat with the AI
            </button>
            <button 
              onClick={() => setActiveTab('flow')}
              className={cn("px-6 py-2 rounded-lg font-bold transition-all", activeTab === 'flow' ? "bg-brand-teal text-brand-navy" : "text-brand-text-secondary hover:text-white")}
            >
              📞 See the Call Flow
            </button>
          </div>

          <div className="glass-card min-h-[500px] flex flex-col p-0 overflow-hidden">
            {activeTab === 'chat' ? (
              <>
                <div className="flex-1 p-6 overflow-y-auto space-y-4 max-h-[400px]">
                  {messages.map((m, i) => (
                    <div key={i} className={cn("flex", m.role === 'user' ? "justify-end" : "justify-start")}>
                      <div className={cn(
                        "max-w-[80%] p-4 rounded-2xl text-sm",
                        m.role === 'user' ? "bg-brand-teal text-brand-navy rounded-tr-none" : "bg-white/10 text-white rounded-tl-none"
                      )}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-white/10 p-4 rounded-2xl rounded-tl-none">
                        <Loader2 className="animate-spin text-brand-teal" size={18} />
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>
                <div className="p-6 border-t border-white/10 bg-white/5">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {promptChips.map(chip => (
                      <button 
                        key={chip} 
                        onClick={() => handleSend(chip)}
                        className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-3 py-1 transition-colors"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                      placeholder="Type your message..."
                      className="flex-1 bg-brand-navy border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-teal"
                    />
                    <button 
                      onClick={() => handleSend()}
                      disabled={isTyping}
                      className="bg-brand-teal text-brand-navy p-3 rounded-xl hover:scale-105 transition-transform disabled:opacity-50"
                    >
                      <Send size={20} />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="p-12 flex flex-col items-center justify-center space-y-8">
                {[
                  { icon: <Phone />, text: "Incoming Call", sub: "Rings once, AI answers instantly" },
                  { icon: <Zap />, text: "Detects Intent", sub: "Books, answers FAQs, or escalates" },
                  { icon: <Calendar />, text: "Checks Availability", sub: "Syncs with your live calendar" },
                  { icon: <CheckCircle2 />, text: "Confirms Booking", sub: "Sends SMS confirmation automatically" },
                ].map((step, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.2 }}
                    className="flex items-center gap-6 w-full max-w-md"
                  >
                    <div className="w-12 h-12 rounded-full bg-brand-teal/20 flex items-center justify-center text-brand-teal flex-shrink-0">
                      {step.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold">{step.text}</h4>
                      <p className="text-sm text-brand-text-secondary">{step.sub}</p>
                    </div>
                    {i < 3 && <div className="hidden sm:block text-brand-teal/30"><ChevronRight /></div>}
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-xl font-bold mb-6">Want this running in your clinic in 48 hours?</p>
          <button 
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Book a Free Demo
          </button>
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (data: any) => {
    console.log(data);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-brand-navy-alt">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl mb-6">Ready to Put Your Front Desk on <span className="text-gradient">Autopilot?</span></h2>
            <p className="text-xl text-brand-text-secondary mb-8 leading-relaxed">
              No long contracts. No setup fee. Cancel anytime. Join 500+ dental clinics growing with SuvionOps.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-brand-text-secondary">Call us directly</p>
                  <p className="text-xl font-bold">+1 (800) SUVION-OPS</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <p className="text-sm text-brand-text-secondary">HIPAA Compliant</p>
                  <p className="text-xl font-bold">Secure Data Handling</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 md:p-10">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-brand-teal/20 rounded-full flex items-center justify-center text-brand-teal mx-auto mb-6">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-3xl font-bold mb-4">Demo Request Sent!</h3>
                <p className="text-brand-text-secondary mb-8">Our team will reach out within 2 hours to schedule your walkthrough.</p>
                <button onClick={() => setSubmitted(false)} className="text-brand-teal font-bold hover:underline">Send another request</button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-text-secondary mb-2">Full Name</label>
                    <input 
                      {...register("name", { required: true })}
                      className="w-full bg-brand-navy border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-teal"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-text-secondary mb-2">Clinic Name</label>
                    <input 
                      {...register("clinic", { required: true })}
                      className="w-full bg-brand-navy border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-teal"
                      placeholder="Smile Dental"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-brand-text-secondary mb-2">Email Address</label>
                  <input 
                    {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                    className="w-full bg-brand-navy border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-teal"
                    placeholder="john@clinic.com"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-text-secondary mb-2">Phone Number</label>
                    <input 
                      {...register("phone", { required: true })}
                      className="w-full bg-brand-navy border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-teal"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-brand-text-secondary mb-2">Operatories</label>
                    <select 
                      {...register("ops")}
                      className="w-full bg-brand-navy border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-teal"
                    >
                      <option value="1-2">1-2</option>
                      <option value="3-5">3-5</option>
                      <option value="6-10">6-10</option>
                      <option value="10+">10+</option>
                    </select>
                  </div>
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn-primary w-full py-4 text-lg mt-4 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? <Loader2 className="animate-spin" /> : "Book My Free Demo →"}
                </button>
                <p className="text-center text-xs text-brand-text-secondary mt-4">
                  By clicking, you agree to our Terms of Service and Privacy Policy.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-brand-teal rounded flex items-center justify-center font-bold text-brand-navy">S</div>
              <span className="text-xl font-extrabold tracking-tighter">SuvionOps</span>
            </div>
            <p className="text-brand-text-secondary max-w-sm mb-6">
              AI Automation for Modern Dental Practices. We help clinics recover lost revenue and scale without increasing overhead.
            </p>
            <div className="flex gap-4">
              {['LinkedIn', 'Instagram', 'Facebook'].map(s => (
                <a key={s} href="#" className="text-brand-text-secondary hover:text-brand-teal transition-colors">{s}</a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-brand-text-secondary">
              <li><a href="#" className="hover:text-brand-teal">Home</a></li>
              <li><a href="#services" className="hover:text-brand-teal">Services</a></li>
              <li><a href="#roi" className="hover:text-brand-teal">ROI Calculator</a></li>
              <li><a href="#demo" className="hover:text-brand-teal">Live Demo</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-brand-text-secondary">
              <li><a href="#" className="hover:text-brand-teal">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-teal">Terms of Service</a></li>
              <li><a href="#" className="hover:text-brand-teal">HIPAA Compliance</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 text-center text-sm text-brand-text-secondary">
          © 2025 SuvionOps. All rights reserved. | suvionops.com
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        
        <Problem />

        <div id="services">
          <ServiceSection 
            title="Service 1"
            subtitle="AI Voice Receptionist"
            description="Our AI Voice Receptionist answers calls instantly in a natural, human-like voice — 24/7. It books appointments, answers FAQs, collects patient info, handles insurance questions, and escalates urgent calls to your team."
            features={[
              { title: "Never Miss a Call", desc: "AI answers on the first ring, day or night" },
              { title: "Sounds Human", desc: "Natural conversation flow, not robotic IVR menus" },
              { title: "Books Appointments", desc: "Checks availability and confirms bookings live" },
            ]}
          >
            <div className="glass-card p-0 overflow-hidden relative group">
              <img 
                src="https://picsum.photos/seed/dental-ai/800/600" 
                alt="AI Voice Receptionist" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 rounded-full bg-brand-teal flex items-center justify-center text-brand-navy hover:scale-110 transition-transform shadow-2xl">
                  <Play fill="currentColor" size={32} className="ml-1" />
                </button>
              </div>
              <div className="absolute bottom-6 left-6 right-6 glass p-4 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest">Live Sample Call</span>
                </div>
              </div>
            </div>
          </ServiceSection>

          <ServiceSection 
            title="Service 2"
            subtitle="Patient Re-call Assistant"
            description="SuvionOps automatically identifies patients overdue for cleanings, check-ups, or incomplete treatment plans — then launches personalized AI-driven SMS, email, and voice sequences to bring them back."
            features={[
              { title: "67% Booking Rate", desc: "Most recalled patients book within 48 hours" },
              { title: "3x ROI", desc: "Massively outperforms manual staff recall efforts" },
              { title: "Zero Staff Hours", desc: "Runs entirely in the background of your practice" },
            ]}
          >
            <div className="glass-card p-8 space-y-6">
              <div className="flex items-center justify-between p-4 glass rounded-xl border-brand-teal/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal"><Clock size={20} /></div>
                  <div>
                    <p className="text-xs text-brand-text-secondary">Patient Overdue</p>
                    <p className="font-bold">John Smith (6mo)</p>
                  </div>
                </div>
                <div className="text-brand-teal"><Zap size={20} /></div>
              </div>
              <div className="flex justify-center"><ArrowRight className="text-brand-teal/30 rotate-90" /></div>
              <div className="p-4 glass rounded-xl border-brand-purple/20">
                <p className="text-xs text-brand-text-secondary mb-2">AI SMS Sent</p>
                <p className="text-sm italic">"Hi John! Aria here from Smile Dental. You're due for a cleaning. Want to grab a spot this Thursday at 2pm?"</p>
              </div>
              <div className="flex justify-center"><ArrowRight className="text-brand-teal/30 rotate-90" /></div>
              <div className="flex items-center justify-between p-4 glass rounded-xl border-green-500/20 bg-green-500/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500"><Calendar size={20} /></div>
                  <div>
                    <p className="text-xs text-brand-text-secondary">Appointment Booked</p>
                    <p className="font-bold">Thursday @ 2:00 PM</p>
                  </div>
                </div>
                <div className="text-green-500"><CheckCircle2 size={20} /></div>
              </div>
            </div>
          </ServiceSection>

          <ServiceSection 
            title="Service 3"
            subtitle="Booking Automation & Nurturing"
            description="From the moment a potential patient fills out a form or clicks an ad — SuvionOps responds in under 60 seconds, nurtures them across SMS and email, and books them directly into your calendar."
            features={[
              { title: "60-Second Response", desc: "Speed to lead is the #1 factor in conversion" },
              { title: "Multi-channel Nurture", desc: "SMS, Email, and Voice follow-ups until booked" },
              { title: "Calendar Sync", desc: "2-way sync with Google, Outlook, and Dentrix" },
            ]}
          >
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Lead Speed", val: "< 60s", icon: <Zap /> },
                { label: "No-Shows", val: "-60%", icon: <TrendingUp /> },
                { label: "Conversion", val: "+45%", icon: <TrendingUp /> },
                { label: "Reviews", val: "Auto", icon: <Star /> },
              ].map((stat, i) => (
                <div key={i} className="glass-card flex flex-col items-center justify-center text-center p-4">
                  <div className="text-brand-teal mb-2">{stat.icon}</div>
                  <p className="text-2xl font-extrabold">{stat.val}</p>
                  <p className="text-[10px] uppercase tracking-widest text-brand-text-secondary">{stat.label}</p>
                </div>
              ))}
            </div>
          </ServiceSection>
        </div>

        <ROICalculator />

        <LiveDemo />

        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl mb-4">Dental Clinics Across Canada <br /> Are Growing with SuvionOps</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                { text: "We recovered over $31,000 in the first quarter alone. The AI recall system is unbelievable.", author: "Dr. Sarah M.", loc: "Toronto, ON" },
                { text: "Our no-show rate went from 28% down to 8%. Patients actually show up now.", author: "Dr. James K.", loc: "Vancouver, BC" },
                { text: "It's like hiring 3 receptionists who never take a day off. Best investment we've made.", author: "Dr. Priya L.", loc: "Mississauga, ON" },
              ].map((t, i) => (
                <div key={i} className="glass-card">
                  <div className="flex text-brand-teal mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-lg italic mb-6">"{t.text}"</p>
                  <div>
                    <p className="font-bold">{t.author}</p>
                    <p className="text-xs text-brand-text-secondary">{t.loc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-white/10">
              {[
                { label: "Clinics Served", val: "500+" },
                { label: "Revenue Recovered", val: "$4.2M+" },
                { label: "Patient Satisfaction", val: "91%" },
                { label: "Setup Time", val: "48-Hrs" },
              ].map((s, i) => (
                <div key={i} className="text-center">
                  <p className="text-3xl md:text-4xl font-extrabold text-brand-teal mb-1">{s.val}</p>
                  <p className="text-xs uppercase tracking-widest text-brand-text-secondary">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-24 bg-brand-navy-alt">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl mb-4">Get Started in 3 Simple Steps</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-12">
              {[
                { step: "01", icon: <Calendar />, title: "Book a Free Demo Call", desc: "We learn about your clinic and show you exactly how it works." },
                { step: "02", icon: <Zap />, title: "We Build Your AI", desc: "Custom setup for your clinic, calendar, and services in 48 hrs." },
                { step: "03", icon: <TrendingUp />, title: "Go Live & Watch It Work", desc: "Your AI receptionist starts answering calls and booking patients." },
              ].map((s, i) => (
                <div key={i} className="relative group">
                  <div className="text-8xl font-black text-white/5 absolute -top-10 -left-4 group-hover:text-brand-teal/10 transition-colors">{s.step}</div>
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-brand-teal/10 flex items-center justify-center text-brand-teal mb-6">
                      {s.icon}
                    </div>
                    <h3 className="text-2xl mb-4">{s.title}</h3>
                    <p className="text-brand-text-secondary leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-16 text-center">
              <button 
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                Start Today →
              </button>
            </div>
          </div>
        </section>

        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}
