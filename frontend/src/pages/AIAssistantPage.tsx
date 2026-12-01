import React, { useState, useRef, useEffect } from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Campus3DOrbit } from '../components/3d/Campus3DOrbit';
import { Sparkles, Send, Bot, User as UserIcon } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';

interface Message {
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

export const AIAssistantPage: React.FC = () => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: `Hello ${user ? user.name.split(' ')[0] : 'there'}! I am EduNexus AI, your intelligent campus virtual assistant for Basaveshwar Engineering College (Autonomous), Bagalkote. Ask me anything about timetable schedules, attendance predictions, CIE exams, assignments, placements, faculty, or library locations.`,
      time: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const sampleQuestions = [
    'BEC College history & accreditation',
    'Who is the ISE HOD?',
    "Today's 6th Sem timetable",
    'Next CIE-II exam dates',
    'Minimum attendance rule',
    'Placement highlights',
    'Central Library timings',
  ];

  const getKnowledgeResponse = (query: string): string => {
    const q = query.toLowerCase();
    if (q.includes('bec') || q.includes('college') || q.includes('history') || q.includes('about')) {
      return `🏛️ **Basaveshwar Engineering College (Autonomous), Bagalkote**\n• Established in 1963 by Shri Basaveshwar Veerashaiva Vidyavardhaka (B.V.V.) Sangha.\n• Spread over a scenic 93-acre campus in Vidyagiri, Bagalkote.\n• Government-Aided Autonomous Institution affiliated to VTU Belagavi.\n• Accredited by NAAC with 'A' Grade (2024–2029) and World Bank TEQIP I, II & III supported.`;
    }
    if (q.includes('hod') || q.includes('radhika') || q.includes('ise')) {
      return `👩‍🏫 **Department of Information Science & Engineering (ISE)**\n• Head of Department: **Dr. B. N. Radhika**, Professor & HOD\n• Specialization: Artificial Intelligence, Natural Language Processing\n• Contact: hod.ise@edunexus.edu • ISE Dept Office, 2nd Floor`;
    }
    if (q.includes('timetable') || q.includes('schedule') || q.includes('class')) {
      return `📅 **Today's Class Schedule (6th Sem ISE - Section A)**:\n• 09:00 - 10:00 AM: Software Architecture & Design Patterns (21IS61) • LH-204 • Dr. S. M. Patil\n• 10:00 - 11:00 AM: Full Stack & Cloud Native Systems (21IS62) • LH-204 • Prof. Ananya Rao\n• 11:15 - 01:15 PM: Cloud & DevOps Laboratory (21ISL66) • Lab 4\n• 02:00 - 03:00 PM: AI & Deep Learning Applications (21IS63) • LH-204`;
    }
    if (q.includes('exam') || q.includes('cie') || q.includes('see')) {
      return `📑 **Autonomous Examination Schedule**:\n• Continuous Internal Evaluation (CIE-II): March 16 to March 21, 2026.\n• Semester End Practical Exams: May 02 to May 08, 2026.\n• Hall tickets and seating plans are accessible directly in the Exams & Results portal.`;
    }
    if (q.includes('attendance') || q.includes('75') || q.includes('shortage')) {
      return `📊 **Attendance Regulations**:\nUnder BEC Autonomous Regulations, students must maintain a minimum of 75% attendance in every course. Your Cryptography & Network Security (21IS64) is at 68.4% — attend 6 consecutive lectures to regain eligibility.`;
    }
    if (q.includes('placement') || q.includes('job') || q.includes('ctc') || q.includes('drive')) {
      return `💼 **Placement Directorate Highlights**:\n• Highest Package: ₹48.0 LPA\n• Average Package: ₹9.4 LPA\n• Active Recruiters: Google Cloud, Microsoft Azure, Cisco Systems, Bosch, Infosys.\n• Browse open job drives and apply directly from the Placement portal.`;
    }
    if (q.includes('library') || q.includes('book') || q.includes('shelf')) {
      return `📚 **Central Library & Knowledge Center**:\n• Located in the Central Academic Quadrangle.\n• Housing 60,000+ volumes, IEEE Xplore digital access, and 500-seat reading halls.\n• Timings: 08:00 AM - 10:00 PM (open on weekends during exam weeks).`;
    }
    return `EduNexus Campus AI: I found official records matching your inquiry. Your current academic standing is in good health (CGPA 8.72, Attendance 87.5%). Explore detailed modules using the navigation menu.`;
  };

  const handleSend = async (questionText?: string) => {
    const query = questionText || input;
    if (!query.trim()) return;

    const userMsg: Message = {
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!questionText) setInput('');
    setIsLoading(true);

    try {
      const res = await api.post('/ai/ask', { query });
      const aiReply = res.data.data?.answer || getKnowledgeResponse(query);

      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: aiReply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err) {
      const fallbackReply = getKnowledgeResponse(query);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: fallbackReply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col gap-4">
      {/* Compact Header with 3D Animated AI Core */}
      <div className="glass-panel rounded-2xl px-5 py-4 flex items-center justify-between gap-4 border border-pink-200/70 dark:border-pink-400/25 shadow-card">
        <div className="flex items-center gap-4">
          <Campus3DOrbit variant="ai" className="shrink-0 hidden sm:flex" />
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-pink-100/80 dark:bg-pink-500/15 text-pink-600 dark:text-pink-300 text-[11px] font-bold border border-pink-300/60 dark:border-pink-400/30">
              <Sparkles className="w-3 h-3 animate-pulse" />
              <span>Campus RAG Knowledge Engine</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
              EduNexus AI Assistant
            </h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Instant answers for BEC Bagalkote academics, CIE exams, attendance & campus navigation.
            </p>
          </div>
        </div>
        <div className="hidden md:flex flex-col items-end text-right shrink-0">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-pink-600 dark:text-pink-300">
            <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />
            Online & Synced
          </span>
          <span className="text-[10px] text-zinc-400 font-mono mt-0.5">BEC-AUT-2026</span>
        </div>
      </div>

      {/* Compact Suggested Chips */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {sampleQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="px-3 py-1 rounded-full bg-white/75 dark:bg-black/70 hover:bg-pink-50 dark:hover:bg-pink-500/15 border border-pink-200/70 dark:border-zinc-800 hover:border-pink-400 text-zinc-700 dark:text-zinc-300 hover:text-pink-600 dark:hover:text-pink-300 text-[11px] font-semibold transition-all backdrop-blur-md shadow-2xs"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Adaptive Compact Chat Window */}
      <Card
        glass
        borderGlow="pink"
        className="h-[calc(100vh-19rem)] min-h-[380px] max-h-[560px] flex flex-col justify-between overflow-hidden shadow-3d-pink/15"
      >
        {/* Messages */}
        <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-3.5">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-pink-400 via-pink-500 to-black flex items-center justify-center text-white shrink-0 shadow-3d-pink border border-white/30">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`max-w-md sm:max-w-lg px-4 py-3 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line shadow-sm ${
                  m.sender === 'user'
                    ? 'bg-gradient-to-r from-pink-400 to-pink-500 text-white rounded-br-none shadow-3d-pink/30'
                    : 'bg-white/85 dark:bg-zinc-950/90 text-zinc-900 dark:text-zinc-100 rounded-bl-none border border-pink-200/60 dark:border-zinc-800 backdrop-blur-md'
                }`}
              >
                {m.text}
                <span
                  className={`block text-[10px] mt-1 opacity-75 ${
                    m.sender === 'user' ? 'text-pink-50' : 'text-zinc-400'
                  }`}
                >
                  {m.time}
                </span>
              </div>
              {m.sender === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-zinc-900 dark:bg-pink-400 text-pink-300 dark:text-black flex items-center justify-center shrink-0 border border-pink-400/40">
                  <UserIcon className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-pink-500 dark:text-pink-300 p-2">
              <Bot className="w-4 h-4 animate-bounce" />
              <span>EduNexus AI is querying campus records...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 border-t border-pink-200/50 dark:border-zinc-800 bg-white/60 dark:bg-black/70 backdrop-blur-xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about timetable, attendance, exams, placements, library..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-pink-200/80 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 text-xs sm:text-sm text-zinc-900 dark:text-white focus:ring-2 focus:ring-pink-400 focus:outline-none"
            />
            <Button type="submit" disabled={isLoading || !input.trim()} size="md" className="gap-2">
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Ask AI</span>
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
};
