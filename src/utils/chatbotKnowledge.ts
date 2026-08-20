import {
  DEPARTMENTS,
  COURSES,
  FACULTY_MEMBERS,
  TIMETABLE_SLOTS,
  EVENTS,
} from '../data/mockData';
import { StudentProfile } from '../types';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  quickActions?: Array<{
    label: string;
    actionTab?: string;
    queryPrompt?: string;
  }>;
  category?: 'college' | 'courses' | 'timetable' | 'faculty' | 'events' | 'attendance' | 'general';
}

export const INITIAL_GREETING_MESSAGE: ChatMessage = {
  id: 'greeting-1',
  sender: 'bot',
  text: `Hello! 👋 I am your **RLS Campus Assistant**, the official AI advisor for **RLS College of BCA**.\n\nI can help you instantly with:\n- 🏫 **College Info & Campus Facilities**\n- 📚 **BCA & B.Tech Courses & Syllabus**\n- ⏰ **Timetable, Lecture Timings & Labs**\n- 👨‍🏫 **Faculty Directory & Cabin Locations**\n- 🏆 **Upcoming Events, Fests & Hackathons**\n- 📊 **Attendance 75% Rule & Shortage Calc**\n\nHow can I assist you today?`,
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  quickActions: [
    { label: '📊 Check 75% Attendance Rule', queryPrompt: 'Explain the 75% attendance policy and exam eligibility' },
    { label: '📚 BCA Course & Subjects', queryPrompt: 'What subjects are taught in BCA and CSE?' },
    { label: '⏰ Today’s Timetable', queryPrompt: 'What is the daily class schedule and timetable?' },
    { label: '🎉 Upcoming College Fests', queryPrompt: 'Tell me about INVENTO hackathon and AURA fest' },
    { label: '👨‍🏫 Contact Faculty & HODs', queryPrompt: 'How can I meet the HOD or faculty members?' },
  ],
  category: 'general',
};

export const QUICK_STARTER_PROMPTS = [
  'What are the BCA course subjects & fees?',
  'What is today’s timetable schedule?',
  'How does the 75% attendance calculator work?',
  'Who is the HOD for Computer Science?',
  'Tell me about INVENTO 2026 Hackathon & AURA Fest',
  'What are the campus facilities and library timings?',
  'How can I get my college ID card or bus pass?',
  'What are the placement statistics & highest package?',
];

/**
 * Robust, highly detailed local knowledge responder for RLS College
 * Used as high-speed instant response and graceful fallback if network/API is unavailable
 */
export function getLocalKnowledgeResponse(
  query: string,
  studentContext?: StudentProfile | null
): { text: string; quickActions?: Array<{ label: string; actionTab?: string; queryPrompt?: string }> } {
  const q = query.toLowerCase().trim();

  // 1. ATTENDANCE & SHORTAGE
  if (
    q.includes('attendance') ||
    q.includes('75%') ||
    q.includes('75 percent') ||
    q.includes('shortage') ||
    q.includes('condonation') ||
    q.includes('absent') ||
    q.includes('miss class') ||
    q.includes('bunk') ||
    q.includes('eligib')
  ) {
    let studentSnippet = '';
    if (studentContext) {
      studentSnippet = `\n\n💡 **Your Current Record (${studentContext.name}):**\n- Overall Attendance: **${studentContext.overallAttendance}%**\n- Status: ${
        studentContext.overallAttendance >= 75
          ? '✅ **Eligible for University Exams**'
          : '⚠️ **Shortage Warning - Below 75%**'
      }`;
    }

    return {
      text: `### 📊 RLS College Attendance Policy & Regulations

1. **Mandatory 75% Rule**:
   - According to University & AICTE regulations, every student must maintain a **minimum of 75% aggregate attendance** in every theory lecture and practical lab session to qualify for semester end examinations.

2. **Attendance Brackets & Consequences**:
   - 🟢 **$\ge$ 85% (Excellent)**: Eligible for academic honors, merit recognition, and unrestricted placement drive participation.
   - 🔵 **75% – 84.9% (Compliant)**: Fully eligible for university examinations.
   - 🟡 **65% – 74.9% (Condonation Zone)**: Requires formal approval from the Academic Board with verified medical certificates or sports representation proofs, subject to a prescribed condonation fee.
   - 🔴 **$< 65\%$ (Critical Shortage)**: Strictly detained from writing end-semester examinations. The subject must be re-registered in the subsequent academic term.

3. **Interactive Attendance Calculator**:
   - We have built a dedicated **Attendance Simulator** right inside your portal where you can calculate exactly how many classes you can afford to miss or how many consecutive classes you need to attend to achieve your target.${studentSnippet}`,
      quickActions: [
        { label: '👉 Open Attendance Calculator', actionTab: 'attendance' },
        { label: '📊 View My Dashboard', actionTab: 'dashboard' },
        { label: '⏰ Check Today\'s Timetable', actionTab: 'timetable' },
      ],
    };
  }

  // 2. TIMETABLE & DAILY SCHEDULE
  if (
    q.includes('timetable') ||
    q.includes('schedule') ||
    q.includes('routine') ||
    q.includes('timing') ||
    q.includes('class time') ||
    q.includes('periods') ||
    q.includes('lunch break') ||
    q.includes('lab time')
  ) {
    return {
      text: `### ⏰ RLS College Academic Timetable & Daily Schedule

**Standard Daily Class Hours (Monday to Saturday):**
- 🕘 **09:00 AM – 10:00 AM**: Period 1 (Core Lecture)
- 🕙 **10:00 AM – 11:00 AM**: Period 2 (Theory / Departmental Elective)
- ☕ **11:00 AM – 11:15 AM**: *Morning Tea & Refreshment Break*
- 🕚 **11:15 AM – 12:15 PM**: Period 3 (Specialization Course)
- 🕛 **12:15 PM – 01:15 PM**: Period 4 (Systems / Engineering Science)
- 🍱 **01:15 PM – 02:00 PM**: *Lunch & Campus Recess*
- 🕑 **02:00 PM – 05:00 PM**: Practical Labs, Capstone Projects, Tutorials & Coding Guild sessions.

**Lab Allocations & Rooms:**
- **Computing Lab 4 & AI GPU Arena**: Academic Block B, 2nd Floor
- **Database & Systems Lab**: Lab Complex 2, Room L-201
- **VLSI & Hardware Tower**: Block E, 1st Floor
- **Seminar Hall & Main Auditorium**: Central Wing B-301`,
      quickActions: [
        { label: '👉 View Interactive Timetable', actionTab: 'timetable' },
        { label: '📚 Explore Course Catalog', actionTab: 'courses' },
        { label: '👨‍🏫 Contact Faculty', actionTab: 'faculty' },
      ],
    };
  }

  // 3. COURSES & SYLLABUS
  if (
    q.includes('course') ||
    q.includes('bca') ||
    q.includes('b.tech') ||
    q.includes('btech') ||
    q.includes('m.tech') ||
    q.includes('mtech') ||
    q.includes('syllabus') ||
    q.includes('subject') ||
    q.includes('credit') ||
    q.includes('curriculum') ||
    q.includes('degree') ||
    q.includes('fee') ||
    q.includes('intake')
  ) {
    return {
      text: `### 📚 Academic Programs & Courses Offered at RLS College

1. **BCA (Bachelor of Computer Applications)**
   - **Duration**: 3 Years (6 Semesters)
   - **Key Focus**: Full Stack Web Development, Cloud Computing, Database Administration, Python & Java Enterprise, Data Structures, Mobile App Development, and Cyber Security.

2. **B.Tech Computer Science & Engineering (CSE)**
   - **Duration**: 4 Years | **Intake**: 180 Seats | **Accreditation**: NBA Tier-1 & NAAC A++
   - **Annual Tuition**: ₹1,45,000 / year
   - **Core Subjects**: Design & Analysis of Algorithms, DBMS, Microservices, Computer Networks & Security, Compiler Design.

3. **B.Tech Artificial Intelligence & Data Science (AI & DS)**
   - **Duration**: 4 Years | **Intake**: 120 Seats | **Annual Tuition**: ₹1,55,000 / year
   - **Core Subjects**: Deep Learning & Neural Architectures, NLP & LLMs, Vision Transformers, Big Data Engineering, GPU Computing.

4. **B.Tech Electronics & Communication Engineering (ECE)**
   - **Duration**: 4 Years | **Annual Tuition**: ₹1,35,000 / year (VLSI, 5G Wireless, Embedded Systems).

5. **M.Tech in Advanced Computing & AI Systems**
   - **Duration**: 2 Years | **Intake**: 30 Seats | **Annual Tuition**: ₹1,60,000 / year.`,
      quickActions: [
        { label: '👉 Browse Full Course Catalog', actionTab: 'courses' },
        { label: '👨‍🏫 View Faculty Directory', actionTab: 'faculty' },
        { label: '📞 Admissions Enquiry', actionTab: 'contact' },
      ],
    };
  }

  // 4. FACULTY & HODs
  if (
    q.includes('faculty') ||
    q.includes('professor') ||
    q.includes('teacher') ||
    q.includes('hod') ||
    q.includes('head of department') ||
    q.includes('cabin') ||
    q.includes('office hour') ||
    q.includes('rameshwar') ||
    q.includes('sunita') ||
    q.includes('anita') ||
    q.includes('sandeep') ||
    q.includes('advisor')
  ) {
    return {
      text: `### 👨‍🏫 Distinguished Faculty & Department Leadership

- **Dr. Rameshwar Sharma** (Professor & HOD - Computer Science)
  - *Qualification*: Ph.D. (IIT Bombay), M.Tech (IIT Delhi) | 22 Years Exp.
  - *Specialization*: Distributed Systems, High-Performance Algorithms & Cloud Computing
  - *Office*: Academic Block A, Cabin 302 (Hours: Mon, Wed, Fri: 3 PM - 5 PM)
  - *Email*: \`rameshwar.sharma@abccollege.edu.in\`

- **Dr. Sunita Kulkarni** (Professor & HOD - AI & Data Science)
  - *Qualification*: Ph.D. (IISc Bangalore), M.S. (Purdue Univ) | 18 Years Exp.
  - *Specialization*: Deep Neural Networks, Vision Transformers & Generative AI
  - *Office*: AI Innovation Center, Room 204 (Hours: Tue, Thu: 2 PM - 4:30 PM)

- **Dr. Anita Roy** (Associate Professor - CSE / DBMS)
  - *Qualification*: Ph.D. in Data Engineering (IIT Kharagpur)
  - *Office*: Academic Block A, Cabin 308 (Hours: Mon, Thu: 11:30 AM - 1:00 PM)

- **Prof. Sandeep Verma** (Assistant Professor & Lab In-charge)
  - *Qualification*: M.Tech (NIT Trichy) | Full Stack & Cloud Native Architectures
  - *Office*: Lab Complex 2, Room L-201

- **Dr. V. K. Namboodiri** (Professor & HOD - ECE)
  - *Specialization*: VLSI Digital IC Design & Semiconductor Physics | Tower 101`,
      quickActions: [
        { label: '👉 Open Full Faculty Directory', actionTab: 'faculty' },
        { label: '⏰ Check Timetable', actionTab: 'timetable' },
        { label: '📞 Campus Contact', actionTab: 'contact' },
      ],
    };
  }

  // 5. EVENTS, FESTS & HACKATHONS
  if (
    q.includes('event') ||
    q.includes('fest') ||
    q.includes('hackathon') ||
    q.includes('invento') ||
    q.includes('aura') ||
    q.includes('spurti') ||
    q.includes('sports') ||
    q.includes('cultural') ||
    q.includes('workshop') ||
    q.includes('activity')
  ) {
    return {
      text: `### 🎉 Major Campus Events & Fests (Academic Year 2026)

1. 🏆 **INVENTO 2026: National Tech Symposium & 36h Hackathon**
   - **Dates**: March 14 – 15, 2026 | **Venue**: Central Auditorium & Computing Arena
   - **Prize Pool**: ₹3,50,000 + Exclusive Tier-1 Tech Internships
   - **Highlights**: AI, Web3, Green Energy tracks with mentors from Google & Microsoft.

2. 🎭 **AURA 2026: Annual Inter-College Cultural Extravaganza**
   - **Dates**: April 03 – 05, 2026 | **Venue**: Open Air Amphitheatre & Stadium
   - **Highlights**: 3 Days of celebrity pro-nites, Battle of the Bands, fashion shows, street dance, and dramatic performances from 40+ visiting colleges.

3. 🏏 **SPURTI 2026: Inter-Department Sports Championship**
   - **Dates**: March 27 – 29, 2026 | **Venue**: Sports Complex & Cricket Pavilion
   - **Sports**: Cricket, Football, Basketball, Volleyball, Badminton, Table Tennis & 100m/400m Athletics.

4. 🤖 **Hands-on Workshop: Autonomous Mobile Robotics & ROS2**
   - **Date**: April 11, 2026 | **Venue**: Robotics COE (Hands-on hardware access & certificate).`,
      quickActions: [
        { label: '👉 Explore All Events & Register', actionTab: 'events' },
        { label: '📊 Student Dashboard', actionTab: 'dashboard' },
      ],
    };
  }

  // 6. CAMPUS FACILITIES, LIBRARY, HOSTEL, CONTACT
  if (
    q.includes('facility') ||
    q.includes('library') ||
    q.includes('hostel') ||
    q.includes('canteen') ||
    q.includes('cafeteria') ||
    q.includes('lab') ||
    q.includes('wifi') ||
    q.includes('gym') ||
    q.includes('location') ||
    q.includes('where') ||
    q.includes('address') ||
    q.includes('phone') ||
    q.includes('email') ||
    q.includes('contact')
  ) {
    return {
      text: `### 🏫 Campus Facilities & Infrastructure at RLS College

- 💻 **Advanced Computing Labs**: 12 fully air-conditioned computer laboratories equipped with Intel Core i9 workstations, Apple Mac Studio suites, and NVIDIA A100 GPU clusters for AI research.
- 📖 **Central Digital Library**: Over 50,000 printed textbooks, 10,000+ national/international journals, digital access to IEEE Xplore, ACM Digital Library, Springer, and 24/7 high-speed e-reading zones.
- 📶 **High-Speed Campus WiFi 6**: Seamless 1 Gbps fiber optic connectivity across academic wings, hostels, and cafeteria.
- 🍽️ **Campus Cafeteria**: Hygienic multi-cuisine food court serving nutritious vegetarian meals, beverages, and snacks from 08:00 AM to 07:30 PM.
- 🛏️ **Hostel Accommodation**: Separate secured residential hostels for boys and girls with 24/7 security, solar water heating, Wi-Fi, study lounges, and medical dispensary.
- 📍 **Campus Location**: College Road, Camp, Belagavi, Karnataka - 590001
- 📞 **Helpline**: +91 (0831) 242-0199 | **Email**: \`info@rlscollege.edu.in\``,
      quickActions: [
        { label: '👉 Campus Contact & Map', actionTab: 'contact' },
        { label: '📚 Explore Courses', actionTab: 'courses' },
      ],
    };
  }

  // 7. PLACEMENTS, JOBS & CAREERS
  if (
    q.includes('placement') ||
    q.includes('job') ||
    q.includes('package') ||
    q.includes('salary') ||
    q.includes('recruiter') ||
    q.includes('company') ||
    q.includes('internship') ||
    q.includes('tpo')
  ) {
    return {
      text: `### 💼 Training & Placement Cell (T&P) Highlights

- **Placement Track Record**: **94.2%** overall placement rate for the graduating batch.
- **Highest Package Offered**: **₹42.5 LPA** (International Cloud Architect role).
- **Average Salary Package**: **₹8.4 LPA** across CSE, AI&DS, and BCA branches.
- **Top Recruiters Visiting Campus**: Google, Microsoft, Amazon, Infosys, Tata Consultancy Services (TCS), Wipro, Cognizant, Cisco, Oracle, Deloitte, L&T Technology.
- **Placement Training**: Regular aptitude drilling, coding bootcamps on LeetCode/CodeChef, mock technical interviews, and soft skill workshops conducted every Saturday.
- **Next Mega Placement Drive**: March 22, 2026 (45+ Tier-1 companies).`,
      quickActions: [
        { label: '👉 View Placement Drive Details', actionTab: 'events' },
        { label: '📊 Check Student Portal', actionTab: 'dashboard' },
      ],
    };
  }

  // 8. ADMISSION, FEES & SCHOLARSHIPS
  if (
    q.includes('admission') ||
    q.includes('apply') ||
    q.includes('scholarship') ||
    q.includes('exam') ||
    q.includes('result') ||
    q.includes('cgpa') ||
    q.includes('grade') ||
    q.includes('id card') ||
    q.includes('bus pass')
  ) {
    return {
      text: `### 🎓 Admissions, Examinations & Student Services

1. **Admissions Process**:
   - Admissions for BCA and B.Tech are open through the State Entrance Examination (KCET/COMEDK) and Institutional Merit Quota.
   - Helpline: \`admissions@rlscollege.edu.in\` | Phone: +91 94481 23456.

2. **Scholarship Opportunities**:
   - Post-Matric Karnataka State Scholarship (SSP Portal).
   - Merit-cum-Means Academic Excellence Scholarships (up to 50% tuition waiver for top 5 rankers in each branch).
   - Pragati & Saksham National AICTE Technical Scholarships.

3. **Evaluation & Grading Scheme**:
   - Continuous Internal Evaluation (CIE): 20 Marks (Tests, Assignments, Lab Records, Attendance).
   - Semester End Examination (SEE): 80 Marks.
   - 10-Point Absolute CGPA Scale.

4. **College ID Card & Bus Pass**:
   - ID cards and smart RFID access cards are issued by the Student Administrative Wing (Ground Floor, Room G-04).
   - KSRTC Student Bus Pass authentication forms are attested in the main office counter daily from 10:00 AM to 01:00 PM.`,
      quickActions: [
        { label: '👉 Contact Academic Office', actionTab: 'contact' },
        { label: '📊 Open Student Portal', actionTab: 'dashboard' },
      ],
    };
  }

  // DEFAULT CONTEXTUAL ASSISTANT RESPONSE
  return {
    text: `Thank you for asking! As the **RLS College AI Assistant**, I am here to guide you with any details regarding **RLS College of BCA**.\n\nHere are some of the most helpful topics you can ask me about:\n- 📊 **"What is the minimum 75% attendance rule?"**\n- 📚 **"What subjects are in BCA and B.Tech?"**\n- ⏰ **"Show me the daily timetable and lab hours"**\n- 👨‍🏫 **"Who are the professors and HODs?"**\n- 🎉 **"Tell me about INVENTO 2026 and AURA cultural fest"**\n- 💼 **"What are the placement packages and top recruiters?"**\n- 🏫 **"Where is the campus and what are the library timings?"**\n\nFeel free to type any specific question or click one of the quick options below!`,
    quickActions: [
      { label: '📊 75% Attendance Calculator', actionTab: 'attendance' },
      { label: '⏰ View Timetable', actionTab: 'timetable' },
      { label: '📚 Courses & Syllabus', actionTab: 'courses' },
      { label: '👨‍🏫 Faculty Directory', actionTab: 'faculty' },
      { label: '🎉 Campus Events & Fests', actionTab: 'events' },
    ],
  };
}
