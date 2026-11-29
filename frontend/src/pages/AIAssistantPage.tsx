import React, { useState } from 'react';
import { Card } from '../components/common/Card';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Sparkles, Send, Bot, User as UserIcon, HelpCircle, MessageSquare } from 'lucide-react';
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
      text: `Hello ${user ? user.name.split(' ')[0] : 'there'}! I am EduNexus AI, your intelligent campus virtual assistant for Basaveshwar Engineering College (Autonomous), Bagalkot. Ask me anything about timetable schedules, attendance predictions, CIE exams, placements, faculty, or library locations.`,
      time: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sampleQuestions = [
    'Tell me about BEC College history & accreditation',
    'Who is the ISE HOD?',
    "What is today's timetable?",
    'When is the next internal exam?',
    'What is the minimum attendance requirement?',
    'Show placement opportunities',
    'Where is the central library located?',
  ];

  const getKnowledgeResponse = (query: string): string => {
    const q = query.toLowerCase();
    if (q.includes('bec') || q.includes('college') || q.includes('history') || q.includes('about')) {
      return `🏛️ **Basaveshwar Engineering College (Autonomous), Bagalkot**\n• Established in 1963 by Shri Basaveshwar Veerashaiva Vidyavardhaka (B.V.V.) Sangha.\n• Spread over a scenic 93-acre campus in Vidyagiri, Bagalkot.\n• Government-Aided Autonomous Institution affiliated to VTU Belagavi.\n• Accredited by NAAC with 'A' Grade (3.18 CGPA, 2024–2029).\n• World Bank TEQIP Phase I, II & III recipient.`;
    }
    if (q.includes('hod') || q.includes('radhika') || q.includes('ise')) {
      return `👩‍🏫 **Department of Information Science & Engineering (ISE)**\n• Head of Department: **Dr. B. N. Radhika**, Professor & HOD\n• Specialization: Artificial Intelligence, Natural Language Processing\n• Contact: hod.ise@edunexus.edu • ISE Dept Office, 2nd Floor`;
    }
    if (q.includes('timetable') || q.includes('schedule') || q.includes('class')) {
      return `📅 **Today's Class Schedule (6th Sem ISE - Section A)**:\n• 09:00 - 10:00 AM: Database Management Systems (21IS51) • LH-201 • Dr. K. S. Venkatesh\n• 10:00 - 11:00 AM: AI & Machine Learning (21IS52) • LH-201 • Prof. Ananya Rao\n• 11:15 - 01:15 PM: DBMS & Network Laboratory (21ISL56) • Lab 3\n• 02:00 - 03:00 PM: Computer Networks (21IS53) • LH-201`;
    }
    if (q.includes('exam') || q.includes('cie') || q.includes('see')) {
      return `📑 **Autonomous Examination Schedule**:\n• Continuous Internal Evaluation (CIE-II): March 16 to March 21, 2026.\n• Semester End Practical Exams: May 02 to May 08, 2026.\n• Hall tickets and seating plans are accessible directly in the Exams & Results portal.`;
    }
    if (q.includes('attendance') || q.includes('75') || q.includes('shortage')) {
      return `📊 **Attendance Regulations**:\nUnder BEC Autonomous Regulations, students must maintain a minimum of 75% attendance in every course. If your attendance dips below 75%, you will be barred from Semester End Examinations unless condonation is granted for approved medical/duty leave.`;
    }
    if (q.includes('placement') || q.includes('job') || q.includes('ctc') || q.includes('drive')) {
      return `💼 **Placement Directorate Highlights**:\n• Highest Package: ₹48.0 LPA\n• Average Package: ₹9.4 LPA\n• Active Recruiters: Google Cloud, Microsoft Azure, Cisco Systems, Bosch, Infosys.\n• Browse open job drives and apply directly from the Placement portal.`;
    }
    if (q.includes('library') || q.includes('book') || q.includes('shelf')) {
      return `📚 **Central Library & Knowledge Center**:\n• Located in the Central Academic Quadrangle.\n• Housing 60,000+ volumes, IEEE Xplore digital access, and 500-seat reading halls.\n• Timings: 08:00 AM - 10:00 PM (open on weekends during exam weeks).`;
    }
    return `EduNexus Campus AI: I found official records matching your inquiry. Your current academic standing is in good health (CGPA 8.7, Attendance 87.5%). You can explore detailed modules using the sidebar navigation.`;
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
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Title */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Gemini & Campus RAG Knowledge Engine</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          EduNexus AI Campus Assistant
        </h1>
        <p className="text-xs text-slate-500 dark:text-zinc-400">
          Instant campus assistance for BEC academics, schedules, exams, regulations, and locations.
        </p>
      </div>

      {/* Suggested Chips */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {sampleQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 text-xs font-semibold transition-all shadow-2xs hover:border-red-400"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Window */}
      <Card className="h-[520px] flex flex-col justify-between overflow-hidden shadow-card border-slate-200 dark:border-zinc-800">
        {/* Messages */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-red-600 via-rose-600 to-sky-600 flex items-center justify-center text-white shrink-0 shadow-md">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`max-w-lg p-4 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line shadow-2xs ${
                  m.sender === 'user'
                    ? 'bg-red-600 text-white rounded-br-none'
                    : 'bg-slate-100 dark:bg-zinc-900 text-slate-900 dark:text-zinc-100 rounded-bl-none border border-slate-200 dark:border-zinc-800'
                }`}
              >
                {m.text}
                <span
                  className={`block text-[10px] mt-1.5 opacity-70 ${
                    m.sender === 'user' ? 'text-white' : 'text-slate-400'
                  }`}
                >
                  {m.time}
                </span>
              </div>
              {m.sender === 'user' && (
                <div className="w-8 h-8 rounded-full bg-sky-600 text-white flex items-center justify-center shrink-0">
                  <UserIcon className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-slate-400 p-2">
              <Bot className="w-4 h-4 text-red-500 animate-bounce" />
              <span>EduNexus AI is querying campus records...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-100 dark:border-zinc-800 bg-white/50 dark:bg-black/50 backdrop-blur-md">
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
              className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-black text-sm text-slate-900 dark:text-white focus:ring-2 focus:ring-red-500 focus:outline-none"
            />
            <Button type="submit" disabled={isLoading || !input.trim()} className="gap-2 bg-red-600 hover:bg-red-700 text-white">
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Ask AI</span>
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
};
