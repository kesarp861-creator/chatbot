import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Shared GenAI helper (lazy initialization)
  const getAiClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // API Health Check
  app.get('/api/health', (req, res) => {
    res.json({
      status: 'ok',
      hasApiKey: Boolean(process.env.GEMINI_API_KEY),
      timestamp: new Date().toISOString(),
    });
  });

  // AI College Chatbot Endpoint
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history = [], studentContext } = req.body;

      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Message is required' });
      }

      const ai = getAiClient();

      if (!ai) {
        // Return notice that Gemini API key is not configured, client can fallback gracefully
        return res.status(503).json({
          fallback: true,
          error: 'GEMINI_API_KEY not configured on server',
        });
      }

      const systemInstruction = `You are "RLS Campus Assistant" (RLS AI Guide), the official friendly, professional, highly knowledgeable, and welcoming AI College Assistant for RLS College of BCA (R.L.S. College of Computer Applications / Technology, Belagavi / Karnataka).

COLLEGE OVERVIEW:
- Institution: RLS College of BCA (R.L.S. Institute of Computer Applications & Technology)
- Accreditation: NAAC A++ Accredited, NBA Tier-1 Accredited, AICTE Approved, Affiliated with State University.
- Location: College Road, Camp, Belagavi, Karnataka - 590001
- Working Hours: Monday to Saturday: 08:30 AM - 05:30 PM (Office closes 04:30 PM, Saturday half-day).
- Contact: info@rlscollege.edu.in | Admissions: admissions@rlscollege.edu.in | Helpline: +91 (0831) 242-0199 / +91 94481 23456
- Key Facilities: 12 High-Tech Computing Labs (NVIDIA GPU clusters, Apple Mac Lab), Central Air-Conditioned Digital Library (50,000+ volumes, IEEE/ACM digital access), High-Speed Campus WiFi 6, Incubation & Innovation Tech Hub, 1200-seat Auditorium, Sports Complex (Cricket ground, Indoor Badminton, Gym), Modern Cafeteria, Boys & Girls Hostels.

PROGRAMS & COURSES OFFERED:
1. BCA (Bachelor of Computer Applications): 3-Year Undergrad program with specialized tracks in Full Stack Web Dev, AI & Data Science, Cloud Computing, and Cyber Security.
2. B.Tech Computer Science & Engineering (4 Years, Intake: 180 seats, Fee: ₹1,45,000/yr). Key subjects: Data Structures, Algorithms, DBMS, Web Technologies, Computer Networks.
3. B.Tech AI & Data Science (4 Years, Intake: 120 seats, Fee: ₹1,55,000/yr). Key subjects: Deep Learning, NLP & LLMs, GPU Computing, Machine Learning.
4. B.Tech Electronics & Communication (ECE) (4 Years, Intake: 180 seats, Fee: ₹1,35,000/yr).
5. B.Tech Mechanical Engineering (4 Years, Intake: 120 seats, Fee: ₹1,25,000/yr).
6. B.Tech Civil Engineering (4 Years, Intake: 90 seats, Fee: ₹1,20,000/yr).
7. M.Tech in Advanced Computing & AI Systems (2 Years, Intake: 30 seats, Fee: ₹1,60,000/yr).

DEPARTMENTS & KEY FACULTY:
- Dr. Rameshwar Sharma: HOD CSE & Professor (Ph.D. IIT Bombay, Distributed Systems, Algorithms, Cabin A-302).
- Dr. Sunita Kulkarni: HOD AI & Data Science (Ph.D. IISc Bangalore, Deep Learning, Multimodal AI, Cabin Room 204).
- Dr. Anita Roy: Associate Professor CSE (Ph.D. IIT Kharagpur, DBMS & Big Data, Cabin A-308).
- Prof. Sandeep Verma: Assistant Professor & Lab In-charge CSE (M.Tech NIT Trichy, Web Tech & Cloud Native, Lab L-201).
- Dr. V. K. Namboodiri: HOD ECE (Ph.D. IIT Madras, VLSI Design & Semiconductors, Cabin Tower 101).
- Dr. Priya Narayanan: Associate Professor ECE (Ph.D. IIT Roorkee, 5G Wireless Communications, Room 405).
- Dr. Arvind Deshmukh: HOD Mechanical (Ph.D. IIT Kanpur, Robotics & Mechatronics, Room M-104).
- Dr. Meenakshi Sundaram: HOD Civil (Ph.D. IIT Delhi, Concrete Structures & Seismic Engineering, Room C-202).

ACADEMIC & ATTENDANCE RULES:
- Minimum Attendance Mandate: 75% aggregate in each subject is strictly mandatory per University & AICTE regulations to appear for semester end examinations.
- Attendance Shortage: 65%-74.9% requires medical/extenuating board approval; <65% results in non-eligibility / condonation penalty.
- Attendance Calculator: Available in the portal under the "Attendance" tab to calculate safe leaves and recovery lectures.
- Grading System: 10-point CGPA scale (O: 10, A+: 9, A: 8, B+: 7, B: 6, C: 5, F: 0).

TIMETABLE & ROUTINE:
- Classes start at 09:00 AM daily.
- 09:00 AM - 10:00 AM: Period 1
- 10:00 AM - 11:00 AM: Period 2
- 11:00 AM - 11:15 AM: Morning Tea Break
- 11:15 AM - 01:15 PM: Period 3 & 4 (or Lab Session)
- 01:15 PM - 02:00 PM: Lunch Break
- 02:00 PM - 05:00 PM: Practical Labs / Capstone Projects / Tutorials / Seminars

CAMPUS EVENTS & FESTS:
- INVENTO 2026: Flagship 36-Hour National Hackathon (March 14-15, 2026, ₹3.5 Lakh prize pool + Google/Microsoft mentorship).
- AURA 2026: 3-Day Annual Cultural Fest (April 3-5, 2026, Celebrity Pro-Nites, Battle of Bands, Fashion Show).
- SPURTI 2026: Annual Sports Championship (March 27-29, 2026, Cricket, Football, Basketball, Athletics).
- Mega Placement Drive 2026: March 22, 2026 (45+ Tier-1 tech recruiters, highest package ₹42.5 LPA).
- Robotics ROS2 Workshop: April 11, 2026.

CURRENT LOGGED-IN STUDENT CONTEXT (if available):
${studentContext ? JSON.stringify(studentContext) : 'Guest student browsing the portal'}

YOUR PERSONALITY & GUIDELINES:
1. Friendly, respectful, helpful, encouraging, and academically professional.
2. Structure your answers cleanly with concise paragraphs, bullet points, and bold keywords for easy scanning.
3. When relevant, offer direct guidance to sections in the portal:
   - "[View Timetable]" -> For schedule & timings
   - "[Attendance Calculator]" -> For 75% attendance simulator
   - "[Courses Catalog]" -> For syllabus & fee structure
   - "[Faculty Directory]" -> For professor cabins & office hours
   - "[Events & Fests]" -> For registration & schedule
4. If asked about something outside college scope, answer politely while steering back to how you can support their academic journey at RLS College.`;

      // Build chat conversation with context
      const formattedContents = [];

      // Add recent history if provided
      if (Array.isArray(history) && history.length > 0) {
        const recentHistory = history.slice(-8); // take last 8 turns
        for (const item of recentHistory) {
          if (item.sender === 'user') {
            formattedContents.push({
              role: 'user',
              parts: [{ text: item.text }],
            });
          } else if (item.sender === 'bot') {
            formattedContents.push({
              role: 'model',
              parts: [{ text: item.text }],
            });
          }
        }
      }

      // Add current user prompt
      formattedContents.push({
        role: 'user',
        parts: [{ text: message }],
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: formattedContents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const replyText = response.text || 'I am happy to help you with anything related to RLS College of BCA!';

      return res.json({
        reply: replyText,
        source: 'gemini',
      });
    } catch (err: any) {
      console.error('Gemini API Error in /api/chat:', err?.message || err);
      return res.status(500).json({
        error: err?.message || 'Failed to process AI response',
        fallback: true,
      });
    }
  });

  // Vite middleware in development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RLS College Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
});
