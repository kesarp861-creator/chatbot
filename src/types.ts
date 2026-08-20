export type DepartmentId = 'all' | 'bca' | 'cse' | 'ece' | 'me' | 'ce' | 'aids' | 'eee';

export type ProgramLevel = 'all' | 'bca' | 'btech' | 'mtech' | 'phd';

export interface DepartmentInfo {
  id: DepartmentId;
  name: string;
  shortName: string;
  hodName: string;
  hodEmail: string;
  established: number;
  totalStudents: number;
  totalFaculty: number;
  description: string;
  icon: string;
}

export interface SubjectItem {
  code: string;
  name: string;
  credits: number;
  type: 'Theory' | 'Practical / Lab' | 'Elective' | 'Project';
  semester: number;
  facultyName: string;
  hoursPerWeek: number;
  description: string;
  syllabus: string[];
}

export interface Course {
  id: string;
  code: string;
  title: string;
  degree: 'BCA' | 'B.Tech' | 'M.Tech' | 'Ph.D';
  departmentId: DepartmentId;
  departmentName: string;
  durationYears: number;
  intakeSeats: number;
  accreditation: string;
  description: string;
  careerProspects: string[];
  subjects: SubjectItem[];
  feePerYear: string;
}

export interface TimetableSlot {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  timeSlot: string; // e.g. "09:00 AM - 10:00 AM"
  startTime: string; // "09:00"
  endTime: string; // "10:00"
  subjectCode: string;
  subjectName: string;
  room: string;
  facultyName: string;
  type: 'Lecture' | 'Lab' | 'Tutorial' | 'Seminar' | 'Break';
  departmentId: DepartmentId;
  semester: number;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  departmentId: DepartmentId;
  departmentName: string;
  qualification: string;
  experienceYears: number;
  email: string;
  phone: string;
  officeLocation: string;
  officeHours: string;
  imageUrl: string;
  specialization: string;
  subjectsTaught: string[];
  publicationsCount: number;
  researchInterests: string[];
}

export type EventCategory = 'all' | 'technical' | 'cultural' | 'sports' | 'hackathon' | 'placement' | 'workshop';

export interface CollegeEvent {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  time: string;
  venue: string;
  description: string;
  organizer: string;
  registrationDeadline: string;
  prizePool?: string;
  entryFee: string;
  imageUrl: string;
  featured?: boolean;
  registeredCount: number;
  maxCapacity: number;
  tags: string[];
}

export interface AttendanceSubject {
  subjectCode: string;
  subjectName: string;
  attendedClasses: number;
  totalClasses: number;
  percentage: number;
  faculty: string;
  status: 'Good' | 'Warning' | 'Critical';
}

export interface Assignment {
  id: string;
  title: string;
  subjectCode: string;
  subjectName: string;
  dueDate: string;
  dueTime: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Pending' | 'Submitted' | 'Graded';
  score?: string;
  instructions: string;
  assignedDate: string;
}

export interface UpcomingClass {
  id: string;
  time: string;
  subjectName: string;
  subjectCode: string;
  room: string;
  facultyName: string;
  type: 'Lecture' | 'Lab' | 'Tutorial';
  isLiveNow?: boolean;
}

export interface StudentProfile {
  id: string;
  name: string;
  rollNumber: string;
  registrationNumber: string;
  department: string;
  departmentId: DepartmentId;
  semester: number;
  year: string;
  section: string;
  cgpa: number;
  sgpaLatest: number;
  overallAttendance: number;
  avatarUrl: string;
  email: string;
  phone: string;
  advisorName: string;
  advisorEmail: string;
  feeStatus: 'Paid' | 'Pending' | 'Partial';
  attendanceRecords: AttendanceSubject[];
  upcomingClasses: UpcomingClass[];
  assignments: Assignment[];
}

export interface CollegeNotice {
  id: string;
  title: string;
  date: string;
  category: 'Exam' | 'Academic' | 'Admission' | 'General' | 'Placement';
  isUrgent?: boolean;
  description: string;
  attachmentUrl?: string;
}
