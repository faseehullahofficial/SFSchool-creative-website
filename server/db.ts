import fs from "fs";
import path from "path";

// Define the database path
const DB_PATH = path.join(process.cwd(), "server_db.json");

// Helper types
export interface Admin {
  id: string;
  username: string;
  passwordHash: string;
}

export interface Course {
  id: string;
  title: string;
  code: string;
  description: string;
  duration: string;
  teacherId: string;
  category: string;
  image: string;
  syllabus: string[];
}

export interface Teacher {
  id: string;
  name: string;
  designation: string;
  department: string;
  qualification: string;
  experience: string;
  image: string;
  email: string;
  phone: string;
  bio: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  date: string;
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  category: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  category: string;
  isImportant: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  isRead: boolean;
}

export interface AdmissionRequest {
  id: string;
  studentName: string;
  parentName: string;
  email: string;
  phone: string;
  grade: string;
  dob: string;
  address: string;
  status: "pending" | "approved" | "rejected";
  date: string;
}

export interface DatabaseSchema {
  admins: Admin[];
  courses: Course[];
  teachers: Teacher[];
  gallery: GalleryItem[];
  events: SchoolEvent[];
  notices: Notice[];
  contacts: ContactMessage[];
  admissions: AdmissionRequest[];
}

// Initial seed data
const initialData: DatabaseSchema = {
  admins: [
    {
      id: "admin-1",
      username: "admin",
      // Plain text "admin123" hashed simply for security or stored directly
      passwordHash: "admin123",
    }
  ],
  teachers: [
    {
      id: "t-1",
      name: "Dr. Sarah Jenkins",
      designation: "Principal & Senior Science Faculty",
      department: "Science",
      qualification: "Ph.D. in Physics, M.Ed.",
      experience: "15 Years",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
      email: "s.jenkins@school.edu",
      phone: "+1 (555) 019-2834",
      bio: "Dr. Jenkins has been leading our school with a focus on academic excellence, modern science education, and holistic development."
    },
    {
      id: "t-2",
      name: "Prof. David Miller",
      designation: "Head of Mathematics",
      department: "Mathematics",
      qualification: "M.Sc. in Applied Mathematics",
      experience: "12 Years",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600",
      email: "d.miller@school.edu",
      phone: "+1 (555) 019-5821",
      bio: "Prof. Miller is dedicated to making mathematics engaging and approachable for students of all learning style levels."
    },
    {
      id: "t-3",
      name: "Emily Watson",
      designation: "Senior English Instructor",
      department: "Arts & Languages",
      qualification: "M.A. in English Literature",
      experience: "8 Years",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600",
      email: "e.watson@school.edu",
      phone: "+1 (555) 019-3912",
      bio: "Emily fosters critical thinking and a love for classic and contemporary literature through interactive theater workshops."
    },
    {
      id: "t-4",
      name: "Michael Chang",
      designation: "Computer Science Lead",
      department: "Technology",
      qualification: "B.Tech in Computer Science & Engineering",
      experience: "6 Years",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
      email: "m.chang@school.edu",
      phone: "+1 (555) 019-7241",
      bio: "Michael coordinates our robotics and coding club, teaching Python, Web Development, and AI basics to high schoolers."
    },
    {
      id: "t-5",
      name: "Sophia Martinez",
      designation: "History & Social Studies Faculty",
      department: "Humanities",
      qualification: "M.A. in World History",
      experience: "10 Years",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600",
      email: "s.martinez@school.edu",
      phone: "+1 (555) 019-8133",
      bio: "Sophia brings history to life through simulation debates, archaeological club outings, and interactive historical mapping projects."
    }
  ],
  courses: [
    {
      id: "c-1",
      title: "Advanced Physics & Mechanics",
      code: "PHY-301",
      description: "A comprehensive course covering classical mechanics, electromagnetism, wave optics, and modern quantum theory with hands-on laboratory work.",
      duration: "1 Year",
      teacherId: "t-1",
      category: "Science",
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=600",
      syllabus: [
        "Introduction to Newtonian Mechanics & Kinematics",
        "Electromagnetism & Circuit Dynamics",
        "Thermodynamics & Heat Transfer Systems",
        "Wave Optics and Sound Interference",
        "Introduction to Quantum Physics & Relativistic Mechanics"
      ]
    },
    {
      id: "c-2",
      title: "Calculus & Analytical Geometry",
      code: "MTH-302",
      description: "Master differential and integral calculus, infinite series, coordinate geometry, and vector algebra for engineering applications.",
      duration: "1 Year",
      teacherId: "t-2",
      category: "Mathematics",
      image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=600",
      syllabus: [
        "Limits, Continuity, and Derivative Principles",
        "Applications of Derivatives in Optimization",
        "Definite and Indefinite Integrals",
        "Sequences, Series, and Convergence Tests",
        "Coordinate Geometry & Vectors in 3D Space"
      ]
    },
    {
      id: "c-3",
      title: "English Literature & Rhetoric",
      code: "ENG-201",
      description: "An immersive analysis of Elizabethan theater, Victorian novels, romantic poetry, and persuasive rhetorical composition techniques.",
      duration: "6 Months",
      teacherId: "t-3",
      category: "Humanities",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600",
      syllabus: [
        "Shakespearean Drama: Hamlet and The Tempest",
        "The Rise of the Victorian Novel",
        "Romanticism & Modernist Poetry Movements",
        "Analytical Writing & Essay Rhetorics",
        "Creative Short Story & Drama Seminars"
      ]
    },
    {
      id: "c-4",
      title: "Full-Stack Software Development",
      code: "CS-401",
      description: "Learn web technologies, data structures, backend APIs, and database design. Build full-scale responsive applications.",
      duration: "1 Year",
      teacherId: "t-4",
      category: "Technology",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600",
      syllabus: [
        "HTML5, CSS3, Modern Tailwind Styling & UI Design",
        "JavaScript ES6+ Fundamentals & React Frameworks",
        "Node.js, Express Server, and RESTful API Architectures",
        "Database Foundations: SQL & NoSQL Systems",
        "Project Deployment, Git Workflows, and System Security"
      ]
    },
    {
      id: "c-5",
      title: "World History & Civilization",
      code: "HIS-101",
      description: "Study key historical eras, ancient empires, industrial revolutions, and global dynamics shaping the modern geopolitical landscape.",
      duration: "1 Year",
      teacherId: "t-5",
      category: "Humanities",
      image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=600",
      syllabus: [
        "Ancient Civilizations: Mesopotamia, Egypt, and Greece",
        "Feudalism, Renaissance, and Age of Exploration",
        "The Enlightenment and Democratic Revolutions",
        "World War I & II: Strategic Turning Points",
        "Post-War Era, Cold War, and Modern Globalization"
      ]
    }
  ],
  gallery: [
    {
      id: "g-1",
      title: "High-Tech Science Laboratory",
      category: "Classrooms",
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=600",
      date: "2026-03-12"
    },
    {
      id: "g-2",
      title: "Inter-School Sports Meet Trophy",
      category: "Sports",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=600",
      date: "2026-04-20"
    },
    {
      id: "g-3",
      title: "Annual Science Exhibition",
      category: "Events",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600",
      date: "2026-05-15"
    },
    {
      id: "g-4",
      title: "The Central Library Reading Hall",
      category: "Campus",
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=600",
      date: "2026-01-10"
    },
    {
      id: "g-5",
      title: "Modern Computer Center",
      category: "Classrooms",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=600",
      date: "2026-02-18"
    },
    {
      id: "g-6",
      title: "Football Championship Final",
      category: "Sports",
      image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=600",
      date: "2026-04-22"
    }
  ],
  events: [
    {
      id: "e-1",
      title: "Annual Sports Carnival 2026",
      date: "2026-10-12",
      time: "09:00 AM - 04:00 PM",
      location: "Main Athletics Ground",
      description: "Join us for an exciting day of track events, team championships, gymnastics display, and competitive spirit. Special awards will be distributed by legendary athletes.",
      image: "https://images.unsplash.com/photo-1502904580116-24951b92403f?auto=format&fit=crop&q=80&w=600",
      category: "Sports"
    },
    {
      id: "e-2",
      title: "National Science & Robotics Expo",
      date: "2026-11-05",
      time: "10:00 AM - 05:00 PM",
      location: "Multi-Purpose Auditorium",
      description: "Witness innovation at its best as students exhibit custom IoT models, automated robotics, organic chemistry displays, and interactive virtual reality simulations.",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=600",
      category: "Academic"
    },
    {
      id: "e-3",
      title: "Autumn Music & Cultural Gala",
      date: "2026-09-28",
      time: "05:30 PM - 09:00 PM",
      location: "Outdoor Amphitheater",
      description: "An enchanting evening featuring the school symphonic orchestra, theatrical drama ensembles, and regional classical and modern dance performances.",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=600",
      category: "Cultural"
    }
  ],
  notices: [
    {
      id: "n-1",
      title: "Mid-Term Examination Schedule Announced",
      content: "The mid-term exams for all grades are scheduled to begin on October 1st, 2026. The detailed date sheet, subject lists, and seating plans have been published on the bulletin board. Students must carry their ID cards and essential stationery.",
      date: "2026-07-15",
      category: "Academic",
      isImportant: true
    },
    {
      id: "n-2",
      title: "New Robotics & Coding Club Registrations",
      content: "We are thrilled to launch the new Advanced Robotics Club under the guidance of Mr. Michael Chang. Interested students from Grades 7-12 can sign up at the computer lab. Sessions will be held every Tuesday and Thursday afternoon.",
      date: "2026-07-10",
      category: "General",
      isImportant: false
    },
    {
      id: "n-3",
      title: "Science Lab Renovations & Safety Update",
      content: "The Chemistry and Biology laboratories have been upgraded with high-grade ventilation and advanced sensor equipment. Please note safety rules: laboratory coats and safety goggles are strictly mandatory during practical sessions.",
      date: "2026-07-08",
      category: "Academic",
      isImportant: false
    },
    {
      id: "n-4",
      title: "Admissions Open for Academic Year 2026-27",
      content: "Online registration forms for admissions to Kindergarten through Grade 11 are now open. Prospective parents can submit requests through our portal. Entrance evaluation sessions will be organized in phases.",
      date: "2026-07-01",
      category: "Admission",
      isImportant: true
    }
  ],
  contacts: [
    {
      id: "m-1",
      name: "Marcus Aurelius",
      email: "marcus@philosophy.org",
      phone: "+1 (555) 012-3456",
      subject: "Inquiry about Curriculum",
      message: "Hello, I am seeking information regarding the Advanced Physics curriculum and textbook lists. Please let me know the best person to contact. Thanks!",
      date: "2026-07-16T10:30:00Z",
      isRead: false
    }
  ],
  admissions: [
    {
      id: "a-1",
      studentName: "Alexander Miller",
      parentName: "David Miller",
      email: "d.miller@school.edu",
      phone: "+1 (555) 019-5821",
      grade: "Grade 9",
      dob: "2012-05-14",
      address: "128 Knowledge Way, Boston, MA",
      status: "pending",
      date: "2026-07-17T11:15:00Z"
    }
  ]
};

// Database utility class
class JSONDatabase {
  private data: DatabaseSchema;

  constructor() {
    this.data = initialData;
    this.init();
  }

  private init() {
    try {
      if (fs.existsSync(DB_PATH)) {
        const raw = fs.readFileSync(DB_PATH, "utf-8");
        this.data = JSON.parse(raw);
        // Ensure all required top level arrays exist
        if (!this.data.admins) this.data.admins = initialData.admins;
        if (!this.data.courses) this.data.courses = initialData.courses;
        if (!this.data.teachers) this.data.teachers = initialData.teachers;
        if (!this.data.gallery) this.data.gallery = initialData.gallery;
        if (!this.data.events) this.data.events = initialData.events;
        if (!this.data.notices) this.data.notices = initialData.notices;
        if (!this.data.contacts) this.data.contacts = initialData.contacts;
        if (!this.data.admissions) this.data.admissions = initialData.admissions;
      } else {
        this.save();
      }
    } catch (e) {
      console.error("Error initializing database, using in-memory fallbacks:", e);
    }
  }

  private save() {
    try {
      fs.writeFileSync(DB_PATH, JSON.stringify(this.data, null, 2), "utf-8");
    } catch (e) {
      console.error("Error saving database state:", e);
    }
  }

  // Admins CRUD
  getAdmins() { return this.data.admins; }
  getAdminByUsername(username: string) {
    return this.data.admins.find(a => a.username === username);
  }

  // Teachers CRUD
  getTeachers() { return this.data.teachers; }
  getTeacherById(id: string) { return this.data.teachers.find(t => t.id === id); }
  addTeacher(t: Omit<Teacher, "id">) {
    const id = "t-" + Date.now();
    const newTeacher = { ...t, id };
    this.data.teachers.push(newTeacher);
    this.save();
    return newTeacher;
  }
  updateTeacher(id: string, updates: Partial<Teacher>) {
    const idx = this.data.teachers.findIndex(t => t.id === id);
    if (idx !== -1) {
      this.data.teachers[idx] = { ...this.data.teachers[idx], ...updates, id };
      this.save();
      return this.data.teachers[idx];
    }
    return null;
  }
  deleteTeacher(id: string) {
    this.data.teachers = this.data.teachers.filter(t => t.id !== id);
    // Clean up course assignments if needed, but not strictly necessary or assign to unassigned
    this.save();
    return true;
  }

  // Courses CRUD
  getCourses() { return this.data.courses; }
  getCourseById(id: string) { return this.data.courses.find(c => c.id === id); }
  addCourse(c: Omit<Course, "id">) {
    const id = "c-" + Date.now();
    const newCourse = { ...c, id };
    this.data.courses.push(newCourse);
    this.save();
    return newCourse;
  }
  updateCourse(id: string, updates: Partial<Course>) {
    const idx = this.data.courses.findIndex(c => c.id === id);
    if (idx !== -1) {
      this.data.courses[idx] = { ...this.data.courses[idx], ...updates, id };
      this.save();
      return this.data.courses[idx];
    }
    return null;
  }
  deleteCourse(id: string) {
    this.data.courses = this.data.courses.filter(c => c.id !== id);
    this.save();
    return true;
  }

  // Gallery CRUD
  getGallery() { return this.data.gallery; }
  addGalleryItem(item: Omit<GalleryItem, "id" | "date">) {
    const id = "g-" + Date.now();
    const newItem = { ...item, id, date: new Date().toISOString().split("T")[0] };
    this.data.gallery.push(newItem);
    this.save();
    return newItem;
  }
  deleteGalleryItem(id: string) {
    this.data.gallery = this.data.gallery.filter(g => g.id !== id);
    this.save();
    return true;
  }

  // Events CRUD
  getEvents() { return this.data.events; }
  getEventById(id: string) { return this.data.events.find(e => e.id === id); }
  addEvent(e: Omit<SchoolEvent, "id">) {
    const id = "e-" + Date.now();
    const newEvent = { ...e, id };
    this.data.events.push(newEvent);
    this.save();
    return newEvent;
  }
  updateEvent(id: string, updates: Partial<SchoolEvent>) {
    const idx = this.data.events.findIndex(e => e.id === id);
    if (idx !== -1) {
      this.data.events[idx] = { ...this.data.events[idx], ...updates, id };
      this.save();
      return this.data.events[idx];
    }
    return null;
  }
  deleteEvent(id: string) {
    this.data.events = this.data.events.filter(e => e.id !== id);
    this.save();
    return true;
  }

  // Notices CRUD
  getNotices() { return this.data.notices; }
  addNotice(n: Omit<Notice, "id" | "date">) {
    const id = "n-" + Date.now();
    const newNotice = { ...n, id, date: new Date().toISOString().split("T")[0] };
    this.data.notices.push(newNotice);
    this.save();
    return newNotice;
  }
  updateNotice(id: string, updates: Partial<Notice>) {
    const idx = this.data.notices.findIndex(n => n.id === id);
    if (idx !== -1) {
      this.data.notices[idx] = { ...this.data.notices[idx], ...updates, id };
      this.save();
      return this.data.notices[idx];
    }
    return null;
  }
  deleteNotice(id: string) {
    this.data.notices = this.data.notices.filter(n => n.id !== id);
    this.save();
    return true;
  }

  // Contacts CRUD
  getContacts() { return this.data.contacts; }
  addContact(c: Omit<ContactMessage, "id" | "date" | "isRead">) {
    const id = "m-" + Date.now();
    const newMessage = { ...c, id, date: new Date().toISOString(), isRead: false };
    this.data.contacts.push(newMessage);
    this.save();
    return newMessage;
  }
  markContactAsRead(id: string) {
    const idx = this.data.contacts.findIndex(c => c.id === id);
    if (idx !== -1) {
      this.data.contacts[idx].isRead = true;
      this.save();
      return this.data.contacts[idx];
    }
    return null;
  }
  deleteContact(id: string) {
    this.data.contacts = this.data.contacts.filter(c => c.id !== id);
    this.save();
    return true;
  }

  // Admissions CRUD
  getAdmissions() { return this.data.admissions; }
  addAdmission(a: Omit<AdmissionRequest, "id" | "date" | "status">) {
    const id = "a-" + Date.now();
    const newRequest = { ...a, id, status: "pending" as const, date: new Date().toISOString() };
    this.data.admissions.push(newRequest);
    this.save();
    return newRequest;
  }
  updateAdmissionStatus(id: string, status: "pending" | "approved" | "rejected") {
    const idx = this.data.admissions.findIndex(a => a.id === id);
    if (idx !== -1) {
      this.data.admissions[idx].status = status;
      this.save();
      return this.data.admissions[idx];
    }
    return null;
  }
  deleteAdmission(id: string) {
    this.data.admissions = this.data.admissions.filter(a => a.id !== id);
    this.save();
    return true;
  }
}

export const db = new JSONDatabase();
