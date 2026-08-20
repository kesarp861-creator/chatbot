import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bot,
  Sparkles,
  X,
  Send,
  RotateCcw,
  Maximize2,
  Minimize2,
  Copy,
  Check,
  ChevronRight,
  ExternalLink,
  BookOpen,
  Calendar,
  Users,
  Calculator,
  Flame,
  Volume2,
  VolumeX,
  GraduationCap,
  HelpCircle,
  Clock,
  Sparkle,
} from 'lucide-react';
import { StudentProfile } from '../types';
import {
  ChatMessage,
  INITIAL_GREETING_MESSAGE,
  QUICK_STARTER_PROMPTS,
  getLocalKnowledgeResponse,
} from '../utils/chatbotKnowledge';

interface CollegeChatbotProps {
  activeStudent?: StudentProfile | null;
  onNavigate: (tab: string) => void;
}

export const CollegeChatbot: React.FC<CollegeChatbotProps> = ({
  activeStudent,
  onNavigate,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem('rls_chatbot_history');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // fallback
    }
    return [INITIAL_GREETING_MESSAGE];
  });
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isSpeechEnabled, setIsSpeechEnabled] = useState<boolean>(false);
  const [showNotificationBadge, setShowNotificationBadge] = useState<boolean>(true);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      inputRef.current?.focus();
    }
  }, [isOpen, messages, isTyping]);

  // Save history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('rls_chatbot_history', JSON.stringify(messages));
    } catch {
      // ignore
    }
  }, [messages]);

  // Handle Speech synthesis reading
  const speakText = (text: string) => {
    if (!isSpeechEnabled || typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      // Strip markdown symbols for clean audio
      const clean = text
        .replace(/[*#`_\[\]]/g, '')
        .replace(/https?:\/\/\S+/g, '')
        .trim();
      const utterance = new SpeechSynthesisUtterance(clean);
      utterance.rate = 1.05;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis error:', e);
    }
  };

  // Copy to clipboard
  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Clear chat history
  const handleResetChat = () => {
    setMessages([
      {
        ...INITIAL_GREETING_MESSAGE,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  // Send message handler
  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query || isTyping) return;

    setShowNotificationBadge(false);
    setHasInteracted(true);

    const userMessageId = `user-${Date.now()}`;
    const userMessage: ChatMessage = {
      id: userMessageId,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Call server API (/api/chat) with Gemini or fallback to local knowledge
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          history: messages.map((m) => ({ sender: m.sender, text: m.text })),
          studentContext: activeStudent
            ? {
                name: activeStudent.name,
                rollNumber: activeStudent.rollNumber,
                department: activeStudent.department,
                semester: activeStudent.semester,
                cgpa: activeStudent.cgpa,
                attendance: activeStudent.overallAttendance,
              }
            : null,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.reply) {
          // Format quick action navigation options if relevant keywords appear
          const quickActions: Array<{ label: string; actionTab?: string; queryPrompt?: string }> = [];
          const lowerReply = data.reply.toLowerCase();

          if (lowerReply.includes('attendance') || lowerReply.includes('75%')) {
            quickActions.push({ label: '📊 Open Attendance Calculator', actionTab: 'attendance' });
          }
          if (lowerReply.includes('timetable') || lowerReply.includes('schedule')) {
            quickActions.push({ label: '⏰ Check Timetable', actionTab: 'timetable' });
          }
          if (lowerReply.includes('course') || lowerReply.includes('bca') || lowerReply.includes('syllabus')) {
            quickActions.push({ label: '📚 View Courses Catalog', actionTab: 'courses' });
          }
          if (lowerReply.includes('faculty') || lowerReply.includes('professor') || lowerReply.includes('hod')) {
            quickActions.push({ label: '👨‍🏫 Faculty Directory', actionTab: 'faculty' });
          }
          if (lowerReply.includes('event') || lowerReply.includes('fest') || lowerReply.includes('invento') || lowerReply.includes('aura')) {
            quickActions.push({ label: '🎉 Campus Events & Fests', actionTab: 'events' });
          }

          const botMsg: ChatMessage = {
            id: `bot-${Date.now()}`,
            sender: 'bot',
            text: data.reply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            quickActions: quickActions.length > 0 ? quickActions : undefined,
          };

          setMessages((prev) => [...prev, botMsg]);
          speakText(data.reply);
          setIsTyping(false);
          return;
        }
      }
    } catch {
      // Fetch or server error -> use robust local knowledge responder
    }

    // Local knowledge engine fallback with a natural delay
    setTimeout(() => {
      const localResult = getLocalKnowledgeResponse(query, activeStudent);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: localResult.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        quickActions: localResult.quickActions,
      };

      setMessages((prev) => [...prev, botMsg]);
      speakText(localResult.text);
      setIsTyping(false);
    }, 650);
  };

  // Helper to render markdown-like text nicely
  const renderFormattedContent = (content: string) => {
    const lines = content.split('\n');

    return (
      <div className="space-y-2 text-[13.5px] leading-relaxed text-slate-800">
        {lines.map((line, idx) => {
          const trimmed = line.trim();
          if (!trimmed) {
            return <div key={idx} className="h-1" />;
          }

          // Headers
          if (trimmed.startsWith('### ')) {
            return (
              <h4 key={idx} className="font-bold text-blue-950 text-sm pt-1 border-b border-slate-200/80 pb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-blue-600 inline" />
                {trimmed.replace('### ', '')}
              </h4>
            );
          }
          if (trimmed.startsWith('## ')) {
            return (
              <h3 key={idx} className="font-bold text-blue-950 text-sm pt-1 pb-0.5">
                {trimmed.replace('## ', '')}
              </h3>
            );
          }

          // Bullet points
          if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
            const bulletText = trimmed.substring(2);
            return (
              <div key={idx} className="flex items-start gap-2 pl-1">
                <span className="text-blue-700 font-bold text-xs mt-1">•</span>
                <div className="flex-1">{formatInlineMarkup(bulletText)}</div>
              </div>
            );
          }

          // Numbered items (e.g. 1. , 2. )
          if (/^\d+\.\s/.test(trimmed)) {
            const match = trimmed.match(/^(\d+\.)\s(.*)/);
            if (match) {
              return (
                <div key={idx} className="flex items-start gap-2 pl-1">
                  <span className="text-blue-900 font-bold text-xs mt-0.5 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200/60 shrink-0">
                    {match[1]}
                  </span>
                  <div className="flex-1">{formatInlineMarkup(match[2])}</div>
                </div>
              );
            }
          }

          return <p key={idx}>{formatInlineMarkup(trimmed)}</p>;
        })}
      </div>
    );
  };

  // Helper for inline bold, code, and emphasis
  const formatInlineMarkup = (text: string) => {
    // Regex parsing for bold **text** and `code`
    const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);

    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-bold text-slate-900">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code key={i} className="px-1.5 py-0.5 bg-slate-100 text-blue-900 rounded font-mono text-[12px] border border-slate-200">
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });
  };

  return (
    <>
      {/* Floating Chatbot Launch Trigger Button (Bottom-Right Corner) */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-auto">
        {/* Unread Greeting Tooltip Pill when closed */}
        <AnimatePresence>
          {!isOpen && showNotificationBadge && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl border border-blue-100 p-3 max-w-[260px] text-xs text-slate-700 relative flex items-start gap-2.5 cursor-pointer hover:border-blue-300 transition-all group"
              onClick={() => {
                setIsOpen(true);
                setShowNotificationBadge(false);
              }}
            >
              <div className="w-7 h-7 rounded-xl bg-blue-900 text-amber-400 flex items-center justify-center shrink-0 shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-blue-950 flex items-center justify-between">
                  <span>RLS Campus AI</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </p>
                <p className="text-slate-500 text-[11.5px] mt-0.5">
                  Have questions about courses, timetable, attendance, or faculty? Ask me!
                </p>
              </div>
              <button
                id="close-chatbot-greeting-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowNotificationBadge(false);
                }}
                className="text-slate-400 hover:text-slate-600 p-0.5 rounded cursor-pointer"
                title="Dismiss"
              >
                <X className="w-3 h-3" />
              </button>
              {/* Tooltip triangle indicator */}
              <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-white border-r border-b border-blue-100 rotate-45" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Action Button */}
        <motion.button
          id="floating-ai-chatbot-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setIsOpen((prev) => !prev);
            if (!isOpen) setShowNotificationBadge(false);
          }}
          className={`relative p-3.5 md:p-4 rounded-2xl shadow-2xl transition-all duration-300 flex items-center justify-center cursor-pointer border ${
            isOpen
              ? 'bg-slate-900 text-white border-slate-700 shadow-slate-900/30'
              : 'bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-900 text-white border-blue-700/50 shadow-blue-900/40 hover:shadow-blue-900/60'
          }`}
          aria-label={isOpen ? 'Close AI College Assistant' : 'Open AI College Assistant'}
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <Bot className="w-6 h-6 text-amber-400" />
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
              </div>
              <span className="font-bold text-xs tracking-wide hidden sm:inline-block pr-1">
                Campus AI
              </span>
            </div>
          )}
        </motion.button>
      </div>

      {/* Floating Chat Window Interface */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className={`fixed z-50 bg-white rounded-2xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden transition-all duration-300 ${
              isExpanded
                ? 'bottom-4 right-4 md:bottom-6 md:right-6 w-[94vw] md:w-[720px] h-[85vh] max-h-[850px]'
                : 'bottom-20 right-4 md:bottom-24 md:right-6 w-[94vw] sm:w-[410px] md:w-[440px] h-[75vh] max-h-[640px]'
            }`}
          >
            {/* Chatbot Header */}
            <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 text-white p-3.5 md:p-4 flex items-center justify-between border-b border-blue-800/40 shadow-xs select-none">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-blue-800/80 border border-blue-600/50 flex items-center justify-center text-amber-400 shadow-inner">
                    <Bot className="w-5 h-5" />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-blue-950 rounded-full" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm text-white tracking-tight">RLS Campus AI</h3>
                    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-800/80 text-blue-200 border border-blue-700/50">
                      Official Advisor
                    </span>
                  </div>
                  <p className="text-[11px] text-blue-200/90 flex items-center gap-1.5">
                    <span>Friendly & Professional Academic Assistant</span>
                  </p>
                </div>
              </div>

              {/* Header Action Controls */}
              <div className="flex items-center gap-1">
                {/* Voice toggle */}
                <button
                  id="chatbot-tts-toggle-btn"
                  onClick={() => setIsSpeechEnabled((prev) => !prev)}
                  className={`p-1.5 rounded-lg transition-colors cursor-pointer text-xs ${
                    isSpeechEnabled
                      ? 'bg-amber-400 text-blue-950 font-bold'
                      : 'text-blue-200 hover:text-white hover:bg-blue-800/60'
                  }`}
                  title={isSpeechEnabled ? 'Disable Voice Read Aloud' : 'Enable Voice Read Aloud'}
                >
                  {isSpeechEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>

                {/* Reset Chat */}
                <button
                  id="chatbot-reset-btn"
                  onClick={handleResetChat}
                  className="p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-blue-800/60 transition-colors cursor-pointer"
                  title="Clear Chat History"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                {/* Expand / Minimize Window */}
                <button
                  id="chatbot-expand-toggle-btn"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  className="p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-blue-800/60 transition-colors cursor-pointer hidden sm:block"
                  title={isExpanded ? 'Collapse Window' : 'Expand Window'}
                >
                  {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>

                {/* Close Chatbot */}
                <button
                  id="chatbot-close-btn"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-blue-800/60 transition-colors cursor-pointer"
                  title="Close Chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Student Context Banner if logged in */}
            {activeStudent && (
              <div className="bg-blue-50/80 border-b border-blue-100 px-3.5 py-1.5 flex items-center justify-between text-[11px] text-blue-900">
                <span className="flex items-center gap-1.5 truncate">
                  <GraduationCap className="w-3.5 h-3.5 text-blue-700 shrink-0" />
                  <span className="font-semibold">{activeStudent.name}</span>
                  <span className="text-slate-500">({activeStudent.departmentId.toUpperCase()} Sem {activeStudent.semester})</span>
                </span>
                <span className="font-mono font-bold text-blue-950 shrink-0 pl-2">
                  {activeStudent.overallAttendance}% Attd
                </span>
              </div>
            )}

            {/* Chat Messages Container */}
            <div className="flex-1 p-3.5 md:p-4 overflow-y-auto space-y-4 bg-slate-50/60">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`flex items-start gap-2.5 max-w-[88%] md:max-w-[85%] ${
                      msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    {/* Message Avatar */}
                    {msg.sender === 'bot' ? (
                      <div className="w-7 h-7 rounded-lg bg-blue-900 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 shadow-xs border border-blue-800">
                        <Bot className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="w-7 h-7 rounded-lg bg-slate-800 text-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                        {activeStudent ? activeStudent.name.charAt(0) : 'U'}
                      </div>
                    )}

                    {/* Bubble Content */}
                    <div
                      className={`relative group rounded-2xl p-3.5 shadow-xs text-xs md:text-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-blue-900 text-white rounded-tr-xs'
                          : 'bg-white text-slate-800 border border-slate-200/90 rounded-tl-xs'
                      }`}
                    >
                      {msg.sender === 'bot' ? (
                        renderFormattedContent(msg.text)
                      ) : (
                        <p className="whitespace-pre-wrap">{msg.text}</p>
                      )}

                      {/* Interactive Quick Action Buttons attached to bot message */}
                      {msg.quickActions && msg.quickActions.length > 0 && (
                        <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap gap-1.5">
                          {msg.quickActions.map((action, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                if (action.actionTab) {
                                  onNavigate(action.actionTab);
                                } else if (action.queryPrompt) {
                                  handleSendMessage(action.queryPrompt);
                                }
                              }}
                              className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-900 text-xs font-bold flex items-center gap-1 border border-blue-200/80 transition-colors cursor-pointer shadow-2xs"
                            >
                              <span>{action.label}</span>
                              {action.actionTab && <ExternalLink className="w-3 h-3 text-blue-700" />}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Timestamp & Copy Button on hover */}
                      <div
                        className={`flex items-center justify-between gap-2 mt-2 text-[10px] ${
                          msg.sender === 'user' ? 'text-blue-200' : 'text-slate-400'
                        }`}
                      >
                        <span>{msg.timestamp}</span>
                        {msg.sender === 'bot' && (
                          <button
                            onClick={() => handleCopy(msg.text, msg.id)}
                            className="text-slate-400 hover:text-blue-900 opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded cursor-pointer"
                            title="Copy message"
                          >
                            {copiedId === msg.id ? (
                              <Check className="w-3 h-3 text-emerald-600" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-start gap-2.5 max-w-[85%]">
                  <div className="w-7 h-7 rounded-lg bg-blue-900 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 shadow-xs border border-blue-800">
                    <Bot className="w-4 h-4 animate-pulse" />
                  </div>
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-xs p-3 shadow-xs">
                    <div className="flex items-center gap-1.5 py-1">
                      <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce" />
                      <span className="w-2 h-2 rounded-full bg-blue-700 animate-bounce [animation-delay:0.15s]" />
                      <span className="w-2 h-2 rounded-full bg-blue-800 animate-bounce [animation-delay:0.3s]" />
                      <span className="text-xs text-slate-500 font-medium pl-1.5">
                        Campus Assistant is drafting response...
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Starters Carousel (Only if 1-2 messages) */}
            {messages.length <= 2 && (
              <div className="px-3.5 py-2 bg-white border-t border-slate-100">
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <HelpCircle className="w-3 h-3 text-blue-600" />
                  <span>Frequently Asked Questions</span>
                </p>
                <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
                  {QUICK_STARTER_PROMPTS.slice(0, 5).map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(prompt)}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-900 text-slate-700 rounded-lg text-xs whitespace-nowrap transition-colors border border-slate-200/80 cursor-pointer shrink-0"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Chat Input Bar */}
            <div className="p-3 bg-white border-t border-slate-200 flex flex-col gap-2">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask about courses, timetable, faculty, events, attendance..."
                  className="flex-1 px-3.5 py-2.5 bg-slate-100/90 focus:bg-white text-xs md:text-sm text-slate-900 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-none transition-all"
                  disabled={isTyping}
                />

                <button
                  id="send-chatbot-message-btn"
                  type="submit"
                  disabled={!inputMessage.trim() || isTyping}
                  className="p-2.5 md:p-3 bg-blue-900 hover:bg-blue-800 disabled:opacity-40 disabled:hover:bg-blue-900 text-white rounded-xl transition-all shadow-xs cursor-pointer flex items-center justify-center shrink-0"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

              {/* Bottom Footer Note */}
              <div className="flex items-center justify-between text-[10.5px] text-slate-400 px-1">
                <span>RLS College of BCA • AI Advisor</span>
                <span className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Gemini 3.7 & Local Academic KB
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
