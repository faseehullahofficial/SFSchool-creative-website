import React, { useState, useEffect } from "react";
import { apiService } from "../services/api";
import {
  Teacher,
  Course,
  GalleryItem,
  SchoolEvent,
  Notice,
  ContactMessage,
  AdmissionRequest
} from "../types";
import {
  BookOpen,
  Users,
  Image as ImageIcon,
  Calendar,
  Bell,
  Mail,
  UserCheck,
  BarChart3,
  LogOut,
  Plus,
  Trash2,
  Edit,
  Check,
  X,
  Lock,
  User,
  Key,
  ShieldAlert,
  ChevronRight,
  RefreshCw
} from "lucide-react";

type DashboardTab = "overview" | "courses" | "teachers" | "gallery" | "events" | "notices" | "contacts" | "admissions";

export default function AdminDashboard() {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Active dashboard tab
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");

  // Data states
  const [stats, setStats] = useState({
    courses: 0,
    teachers: 0,
    gallery: 0,
    events: 0,
    notices: 0,
    unreadMessages: 0,
    pendingAdmissions: 0
  });

  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [events, setEvents] = useState<SchoolEvent[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [contacts, setContacts] = useState<ContactMessage[]>([]);
  const [admissions, setAdmissions] = useState<AdmissionRequest[]>([]);

  // Loading states
  const [dataLoading, setDataLoading] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Form states (Editing / Adding toggles)
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Course Form State
  const [courseForm, setCourseForm] = useState({
    title: "",
    code: "",
    description: "",
    duration: "1 Year",
    teacherId: "",
    category: "Science",
    image: "",
    syllabusInput: ""
  });

  // Teacher Form State
  const [teacherForm, setTeacherForm] = useState({
    name: "",
    designation: "",
    department: "Science",
    qualification: "",
    experience: "",
    image: "",
    email: "",
    phone: "",
    bio: ""
  });

  // Gallery Form State
  const [galleryForm, setGalleryForm] = useState({
    title: "",
    category: "Campus",
    image: ""
  });

  // Event Form State
  const [eventForm, setEventForm] = useState({
    title: "",
    date: "",
    time: "",
    location: "Main Campus",
    category: "Academic",
    image: "",
    description: ""
  });

  // Notice Form State
  const [noticeForm, setNoticeForm] = useState({
    title: "",
    content: "",
    category: "General",
    isImportant: false
  });

  // Check login on mount
  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  // Fetch data depending on authentication and triggers
  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchAllDashboardData = async () => {
      setDataLoading(true);
      try {
        const [
          retrievedStats,
          retrievedTeachers,
          retrievedCourses,
          retrievedGallery,
          retrievedEvents,
          retrievedNotices,
          retrievedContacts,
          retrievedAdmissions
        ] = await Promise.all([
          apiService.getStats(),
          apiService.getTeachers(),
          apiService.getCourses(),
          apiService.getGallery(),
          apiService.getEvents(),
          apiService.getNotices(),
          apiService.getContacts(),
          apiService.getAdmissions()
        ]);

        setStats(retrievedStats);
        setTeachers(retrievedTeachers);
        setCourses(retrievedCourses);
        setGallery(retrievedGallery);
        setEvents(retrievedEvents);
        setNotices(retrievedNotices);
        setContacts(retrievedContacts);
        setAdmissions(retrievedAdmissions);
      } catch (err) {
        console.error("Error fetching dashboard credentials/datasets:", err);
      } finally {
        setDataLoading(false);
      }
    };

    fetchAllDashboardData();
  }, [isAuthenticated, refreshTrigger]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const res = await apiService.login({ username, password });
      localStorage.setItem("admin_token", res.token);
      setIsAuthenticated(true);
      setRefreshTrigger(prev => prev + 1);
    } catch (err: any) {
      setLoginError(err.response?.data?.error || "Login rejected. Invalid Admin credentials.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogOut = () => {
    localStorage.removeItem("admin_token");
    setIsAuthenticated(false);
    setActiveTab("overview");
  };

  const triggerRefresh = () => {
    setRefreshTrigger((prev) => prev + 1);
    setIsAdding(false);
    setEditingId(null);
  };

  // --- CRUD ACTIONS ---

  // Courses
  const handleCourseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const syllabus = courseForm.syllabusInput
        ? courseForm.syllabusInput.split("\n").filter(Boolean)
        : [];
      
      const payload = {
        title: courseForm.title,
        code: courseForm.code,
        description: courseForm.description,
        duration: courseForm.duration,
        teacherId: courseForm.teacherId,
        category: courseForm.category,
        image: courseForm.image,
        syllabus
      };

      if (editingId) {
        await apiService.updateCourse(editingId, payload);
      } else {
        await apiService.addCourse(payload);
      }
      triggerRefresh();
    } catch (err) {
      alert("Error committing course data.");
    }
  };

  const startEditCourse = (c: Course) => {
    setEditingId(c.id);
    setIsAdding(true);
    setCourseForm({
      title: c.title,
      code: c.code,
      description: c.description,
      duration: c.duration,
      teacherId: c.teacherId,
      category: c.category,
      image: c.image,
      syllabusInput: c.syllabus.join("\n")
    });
  };

  const deleteCourse = async (id: string) => {
    if (confirm("Are you sure you want to delete this course program?")) {
      await apiService.deleteCourse(id);
      triggerRefresh();
    }
  };

  // Teachers
  const handleTeacherSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await apiService.updateTeacher(editingId, teacherForm);
      } else {
        await apiService.addTeacher(teacherForm);
      }
      triggerRefresh();
    } catch (err) {
      alert("Error committing teacher faculty data.");
    }
  };

  const startEditTeacher = (t: Teacher) => {
    setEditingId(t.id);
    setIsAdding(true);
    setTeacherForm({
      name: t.name,
      designation: t.designation,
      department: t.department,
      qualification: t.qualification,
      experience: t.experience,
      image: t.image,
      email: t.email,
      phone: t.phone,
      bio: t.bio
    });
  };

  const deleteTeacher = async (id: string) => {
    if (confirm("Are you sure you want to delete this teacher faculty profile?")) {
      await apiService.deleteTeacher(id);
      triggerRefresh();
    }
  };

  // Gallery
  const handleGallerySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiService.addGalleryItem(galleryForm);
      triggerRefresh();
      setGalleryForm({ title: "", category: "Campus", image: "" });
    } catch (err) {
      alert("Error uploading gallery visual item.");
    }
  };

  const deleteGalleryItem = async (id: string) => {
    if (confirm("Are you sure you want to delete this image?")) {
      await apiService.deleteGalleryItem(id);
      triggerRefresh();
    }
  };

  // Events
  const handleEventSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await apiService.updateEvent(editingId, eventForm);
      } else {
        await apiService.addEvent(eventForm);
      }
      triggerRefresh();
    } catch (err) {
      alert("Error committing school event record.");
    }
  };

  const startEditEvent = (ev: SchoolEvent) => {
    setEditingId(ev.id);
    setIsAdding(true);
    setEventForm({
      title: ev.title,
      date: ev.date,
      time: ev.time,
      location: ev.location,
      category: ev.category,
      image: ev.image,
      description: ev.description
    });
  };

  const deleteEvent = async (id: string) => {
    if (confirm("Are you sure you want to cancel and delete this event?")) {
      await apiService.deleteEvent(id);
      triggerRefresh();
    }
  };

  // Notices
  const handleNoticeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await apiService.updateNotice(editingId, noticeForm);
      } else {
        await apiService.addNotice(noticeForm);
      }
      triggerRefresh();
    } catch (err) {
      alert("Error committing bulletin notice.");
    }
  };

  const startEditNotice = (n: Notice) => {
    setEditingId(n.id);
    setIsAdding(true);
    setNoticeForm({
      title: n.title,
      content: n.content,
      category: n.category,
      isImportant: n.isImportant
    });
  };

  const deleteNotice = async (id: string) => {
    if (confirm("Are you sure you want to delete this notice bulletin?")) {
      await apiService.deleteNotice(id);
      triggerRefresh();
    }
  };

  // Contacts
  const markMessageAsRead = async (id: string) => {
    await apiService.markContactRead(id);
    triggerRefresh();
  };

  const deleteContactMessage = async (id: string) => {
    if (confirm("Delete this inquiry contact message permanently?")) {
      await apiService.deleteContact(id);
      triggerRefresh();
    }
  };

  // Admissions
  const updateAdmissionStatus = async (id: string, status: "approved" | "rejected") => {
    await apiService.updateAdmissionStatus(id, status);
    triggerRefresh();
  };

  const deleteAdmission = async (id: string) => {
    if (confirm("Delete this admission enrollment entry permanently?")) {
      await apiService.deleteAdmission(id);
      triggerRefresh();
    }
  };

  // --- RENDERS ---

  if (!isAuthenticated) {
    // Elegant Admin Login Page
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 pt-16">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-6 relative">
          
          {/* Logo */}
          <div className="text-center space-y-2">
            <div className="p-3.5 rounded-2xl bg-green-500 text-white shadow-lg w-fit mx-auto">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="font-display font-extrabold text-2xl tracking-tight text-slate-950 dark:text-white">
              Apex Administration
            </h2>
            <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">
              Secured Console Gate
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {loginError && (
              <div className="p-3 rounded-lg bg-red-50 text-red-600 text-xs font-semibold flex items-center gap-2">
                <ShieldAlert className="h-4 w-4" />
                <span>{loginError}</span>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1">
                <User className="h-3.5 w-3.5" /> Username
              </label>
              <input
                type="text"
                required
                placeholder="admin"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 dark:text-slate-200"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center gap-1">
                <Key className="h-3.5 w-3.5" /> Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 dark:text-slate-200"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-xl bg-green-600 hover:bg-green-500 text-white shadow-md disabled:bg-slate-400 transition-all cursor-pointer"
            >
              <span>{loginLoading ? "Verifying..." : "Sign In to Dashboard"}</span>
            </button>
          </form>

          {/* Quick Notice */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/50 dark:border-slate-800 text-slate-400 font-mono text-[10px] text-center">
            <span>Default Demo Credentials: </span>
            <span className="font-bold text-slate-600 dark:text-slate-300">admin</span>
            <span> / </span>
            <span className="font-bold text-slate-600 dark:text-slate-300">admin123</span>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-12 flex transition-colors duration-300">
      
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col lg:flex-row gap-8">
        
        {/* Navigation Sidebar */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-5 space-y-6 lg:sticky lg:top-28 shadow-sm">
            
            {/* Header Identity */}
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="p-2.5 rounded-xl bg-green-500 text-white">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-sm text-slate-900 dark:text-white">Admin Console</h3>
                <span className="text-[10px] text-slate-400 font-mono">Active Session</span>
              </div>
            </div>

            {/* Nav Menu */}
            <nav className="space-y-1">
              {[
                { name: "Console Statistics", tab: "overview", icon: BarChart3 },
                { name: "Academic Courses", tab: "courses", icon: BookOpen },
                { name: "Faculty Members", tab: "teachers", icon: Users },
                { name: "Photo Archive", tab: "gallery", icon: ImageIcon },
                { name: "School Calendar", tab: "events", icon: Calendar },
                { name: "Official Bulletins", tab: "notices", icon: Bell },
                { name: "Contact inquiries", tab: "contacts", icon: Mail, count: stats.unreadMessages },
                { name: "Admissions Portal", tab: "admissions", icon: UserCheck, count: stats.pendingAdmissions }
              ].map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.tab;
                return (
                  <button
                    key={item.tab}
                    onClick={() => {
                      setActiveTab(item.tab as DashboardTab);
                      setIsAdding(false);
                      setEditingId(null);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer ${
                      isActive
                        ? "bg-green-600 text-white shadow-md shadow-green-600/15"
                        : "text-slate-600 hover:text-green-600 dark:text-slate-300 dark:hover:text-green-400 hover:bg-slate-100 dark:hover:bg-slate-800/40"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-4.5 w-4.5" />
                      <span>{item.name}</span>
                    </div>
                    {item.count !== undefined && item.count > 0 && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                        isActive ? "bg-white text-green-600" : "bg-red-500 text-white animate-pulse"
                      }`}>
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Logout Row */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={handleLogOut}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm font-semibold text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 cursor-pointer transition-all"
              >
                <LogOut className="h-4.5 w-4.5" />
                <span>Log Out Admin</span>
              </button>
            </div>

          </div>
        </aside>

        {/* Console Workspace */}
        <main className="flex-1 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          
          {/* Header Controls */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="font-display font-bold text-lg sm:text-2xl text-slate-900 dark:text-white capitalize">
                {activeTab === "overview" ? "Console Statistics" : `${activeTab} Management`}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-sans mt-0.5">
                CRUD actions, state validations, and dynamic school registries.
              </p>
            </div>

            <button
              onClick={triggerRefresh}
              className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 hover:text-green-500 hover:bg-green-50 cursor-pointer transition-colors"
              title="Refresh Dataset"
            >
              <RefreshCw className={`h-4.5 w-4.5 ${dataLoading ? "animate-spin text-green-500" : ""}`} />
            </button>
          </div>

          {/* Tab Workspaces */}

          {/* 1. OVERVIEW Tab */}
          {activeTab === "overview" && (
            <div className="space-y-8 animate-fade-in">
              {/* Analytics stats bento cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { value: stats.courses, label: "Courses Published", icon: BookOpen, color: "text-green-500 bg-green-500/5 border-green-500/10" },
                  { value: stats.teachers, label: "Faculty Members", icon: Users, color: "text-emerald-500 bg-emerald-500/5 border-emerald-500/10" },
                  { value: stats.gallery, label: "Archived Media", icon: ImageIcon, color: "text-blue-500 bg-blue-500/5 border-blue-500/10" },
                  { value: stats.events, label: "Calendar Events", icon: Calendar, color: "text-yellow-500 bg-yellow-500/5 border-yellow-500/10" },
                ].map((stat, i) => (
                  <div key={i} className={`p-4 sm:p-5 rounded-2xl border ${stat.color} space-y-3`}>
                    <div className="p-2 rounded-lg bg-white dark:bg-slate-900 shadow-sm w-fit">
                      <stat.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 dark:text-white">{stat.value}</p>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">{stat.label}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action alert boxes for inquiries and pending requests */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-5 sm:p-6 rounded-2xl border border-red-200 dark:border-red-900/40 bg-red-50/10 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[9px] uppercase tracking-wider font-bold text-red-600 dark:text-red-400">Incoming Support Messages</span>
                    <Mail className="h-5 w-5 text-red-500" />
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
                    {stats.unreadMessages} Unread Messages
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
                    Check out recent inquiries left by prospective parents or university students. Mark them as read on review.
                  </p>
                  <button
                    onClick={() => setActiveTab("contacts")}
                    className="px-4 py-2 text-xs font-bold text-red-600 bg-red-100 dark:bg-red-950/40 hover:bg-red-200 dark:hover:bg-red-900/30 rounded-lg cursor-pointer transition-all"
                  >
                    View Messages
                  </button>
                </div>

                <div className="p-5 sm:p-6 rounded-2xl border border-green-200 dark:border-green-900/40 bg-green-50/10 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[9px] uppercase tracking-wider font-bold text-green-600 dark:text-green-400">Student Enrollment Desk</span>
                    <UserCheck className="h-5 w-5 text-green-500" />
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
                    {stats.pendingAdmissions} Pending Registrations
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
                    Admissions applications are waiting for academic evaluation. Update their status to Approved or Rejected.
                  </p>
                  <button
                    onClick={() => setActiveTab("admissions")}
                    className="px-4 py-2 text-xs font-bold text-green-600 bg-green-100 dark:bg-green-950/40 hover:bg-green-200 dark:hover:bg-green-900/30 rounded-lg cursor-pointer transition-all"
                  >
                    Review Applications
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 2. COURSES WORKSPACE */}
          {activeTab === "courses" && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs text-slate-400">Active Syllabus Catalogs</span>
                {!isAdding && (
                  <button
                    onClick={() => {
                      setIsAdding(true);
                      setEditingId(null);
                      setCourseForm({
                        title: "",
                        code: "",
                        description: "",
                        duration: "1 Year",
                        teacherId: teachers[0]?.id || "",
                        category: "Science",
                        image: "",
                        syllabusInput: ""
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-green-600 text-white hover:bg-green-500 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" /> Add Academic Course
                  </button>
                )}
              </div>

              {isAdding ? (
                /* Dynamic Form */
                <form onSubmit={handleCourseSubmit} className="space-y-4 border border-slate-200/50 dark:border-slate-800 p-5 rounded-2xl bg-slate-50/50 dark:bg-slate-950/20 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <span className="font-mono text-[10px] uppercase font-bold text-green-600 dark:text-green-400">
                      {editingId ? "Edit Course Parameters" : "Add New Course Details"}
                    </span>
                    <button type="button" onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-slate-600">
                      <X className="h-4.5 w-4.5" />
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Course Title *</label>
                      <input
                        type="text"
                        required
                        placeholder="Advanced Mechanics"
                        value={courseForm.title}
                        onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Course Code *</label>
                      <input
                        type="text"
                        required
                        placeholder="PHY-301"
                        value={courseForm.code}
                        onChange={(e) => setCourseForm({ ...courseForm, code: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Category *</label>
                      <select
                        value={courseForm.category}
                        onChange={(e) => setCourseForm({ ...courseForm, category: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      >
                        <option value="Science">Science</option>
                        <option value="Mathematics">Mathematics</option>
                        <option value="Technology">Technology</option>
                        <option value="Humanities">Humanities</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Course Duration</label>
                      <input
                        type="text"
                        placeholder="1 Year or 6 Months"
                        value={courseForm.duration}
                        onChange={(e) => setCourseForm({ ...courseForm, duration: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Assigned Instructor</label>
                      <select
                        value={courseForm.teacherId}
                        onChange={(e) => setCourseForm({ ...courseForm, teacherId: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      >
                        {teachers.map((t) => (
                          <option key={t.id} value={t.id}>{t.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Image Cover URL</label>
                    <input
                      type="text"
                      placeholder="Paste Unsplash Image URL"
                      value={courseForm.image}
                      onChange={(e) => setCourseForm({ ...courseForm, image: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Course Outline Syllabus (One module per line)</label>
                    <textarea
                      rows={3}
                      placeholder="Introduction to Forces&#10;Electrostatics & Currents&#10;Wave Harmonics"
                      value={courseForm.syllabusInput}
                      onChange={(e) => setCourseForm({ ...courseForm, syllabusInput: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none font-mono"
                    ></textarea>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Course Description</label>
                    <textarea
                      rows={2}
                      placeholder="Advanced overview details..."
                      value={courseForm.description}
                      onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                    ></textarea>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 border rounded-lg text-xs text-slate-500">Cancel</button>
                    <button type="submit" className="px-5 py-2 rounded-lg text-xs font-bold bg-green-600 hover:bg-green-500 text-white">Save Course</button>
                  </div>
                </form>
              ) : (
                /* Data table listing */
                <div className="overflow-x-auto border border-slate-200/50 dark:border-slate-800 rounded-2xl">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-950 font-mono text-[10px] uppercase text-slate-400 border-b border-slate-200/50 dark:border-slate-800">
                        <th className="p-4">Code / Category</th>
                        <th className="p-4">Course Program</th>
                        <th className="p-4">Duration</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
                      {courses.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-50/55 dark:hover:bg-slate-950/10">
                          <td className="p-4 font-mono font-bold">
                            <span className="block text-slate-800 dark:text-slate-200">{c.code}</span>
                            <span className="text-[10px] text-green-600 dark:text-green-400">{c.category}</span>
                          </td>
                          <td className="p-4 font-semibold text-slate-850 dark:text-slate-100">{c.title}</td>
                          <td className="p-4 text-slate-400 font-mono">{c.duration}</td>
                          <td className="p-4 text-right space-x-2">
                            <button onClick={() => startEditCourse(c)} className="p-1.5 rounded bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"><Edit className="h-3.5 w-3.5" /></button>
                            <button onClick={() => deleteCourse(c.id)} className="p-1.5 rounded bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* 3. TEACHERS WORKSPACE */}
          {activeTab === "teachers" && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs text-slate-400">Faculty Records Management</span>
                {!isAdding && (
                  <button
                    onClick={() => {
                      setIsAdding(true);
                      setEditingId(null);
                      setTeacherForm({
                        name: "",
                        designation: "",
                        department: "Science",
                        qualification: "",
                        experience: "5 Years",
                        image: "",
                        email: "",
                        phone: "",
                        bio: ""
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-green-600 text-white hover:bg-green-500 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" /> Add Faculty Profile
                  </button>
                )}
              </div>

              {isAdding ? (
                /* Teacher Form */
                <form onSubmit={handleTeacherSubmit} className="space-y-4 border border-slate-200/50 dark:border-slate-800 p-5 rounded-2xl bg-slate-50/50 dark:bg-slate-950/20 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <span className="font-mono text-[10px] uppercase font-bold text-green-600 dark:text-green-400">
                      {editingId ? "Edit Faculty Profile" : "Register New Teacher Profile"}
                    </span>
                    <button type="button" onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-slate-600">
                      <X className="h-4.5 w-4.5" />
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Teacher Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Dr. Sarah Jenkins"
                        value={teacherForm.name}
                        onChange={(e) => setTeacherForm({ ...teacherForm, name: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Designation / Role *</label>
                      <input
                        type="text"
                        required
                        placeholder="Principal & Senior Faculty"
                        value={teacherForm.designation}
                        onChange={(e) => setTeacherForm({ ...teacherForm, designation: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Department *</label>
                      <select
                        value={teacherForm.department}
                        onChange={(e) => setTeacherForm({ ...teacherForm, department: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      >
                        <option value="Science">Science</option>
                        <option value="Mathematics">Mathematics</option>
                        <option value="Arts & Languages">Arts & Languages</option>
                        <option value="Technology">Technology</option>
                        <option value="Humanities">Humanities</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Qualification</label>
                      <input
                        type="text"
                        placeholder="Ph.D. in Physics, M.Ed."
                        value={teacherForm.qualification}
                        onChange={(e) => setTeacherForm({ ...teacherForm, qualification: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Experience</label>
                      <input
                        type="text"
                        placeholder="15 Years"
                        value={teacherForm.experience}
                        onChange={(e) => setTeacherForm({ ...teacherForm, experience: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Direct Email</label>
                      <input
                        type="email"
                        placeholder="s.jenkins@school.edu"
                        value={teacherForm.email}
                        onChange={(e) => setTeacherForm({ ...teacherForm, email: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Direct Phone</label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 019-2834"
                        value={teacherForm.phone}
                        onChange={(e) => setTeacherForm({ ...teacherForm, phone: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Teacher Avatar/Photo URL</label>
                    <input
                      type="text"
                      placeholder="Paste Photo URL"
                      value={teacherForm.image}
                      onChange={(e) => setTeacherForm({ ...teacherForm, image: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Professional Bio</label>
                    <textarea
                      rows={2}
                      placeholder="A short biography outlining teaching methodologies..."
                      value={teacherForm.bio}
                      onChange={(e) => setTeacherForm({ ...teacherForm, bio: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                    ></textarea>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 border rounded-lg text-xs text-slate-500">Cancel</button>
                    <button type="submit" className="px-5 py-2 rounded-lg text-xs font-bold bg-green-600 hover:bg-green-500 text-white">Save Profile</button>
                  </div>
                </form>
              ) : (
                /* Table list */
                <div className="overflow-x-auto border border-slate-200/50 dark:border-slate-800 rounded-2xl">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-950 font-mono text-[10px] uppercase text-slate-400 border-b border-slate-200/50 dark:border-slate-800">
                        <th className="p-4">Teacher Profile</th>
                        <th className="p-4">Department / Designation</th>
                        <th className="p-4">Experience</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
                      {teachers.map((t) => (
                        <tr key={t.id} className="hover:bg-slate-50/55 dark:hover:bg-slate-950/10">
                          <td className="p-4 flex items-center gap-2.5">
                            <img src={t.image} alt={t.name} referrerPolicy="no-referrer" className="h-8 w-8 rounded-full object-cover border border-slate-200" />
                            <span className="font-bold text-slate-900 dark:text-slate-100">{t.name}</span>
                          </td>
                          <td className="p-4 text-slate-600 dark:text-slate-350">
                            <span className="block font-semibold">{t.designation}</span>
                            <span className="text-[10px] font-mono text-green-600 dark:text-green-400 uppercase">{t.department}</span>
                          </td>
                          <td className="p-4 font-mono text-slate-400">{t.experience}</td>
                          <td className="p-4 text-right space-x-2">
                            <button onClick={() => startEditTeacher(t)} className="p-1.5 rounded bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"><Edit className="h-3.5 w-3.5" /></button>
                            <button onClick={() => deleteTeacher(t.id)} className="p-1.5 rounded bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* 4. GALLERY WORKSPACE */}
          {activeTab === "gallery" && (
            <div className="space-y-6 animate-fade-in">
              <span className="font-mono text-xs text-slate-400 block border-b pb-2">Photo Gallery Manager</span>
              
              {/* Add form */}
              <form onSubmit={handleGallerySubmit} className="grid sm:grid-cols-12 gap-4 p-4 border border-slate-200/50 dark:border-slate-800 rounded-2xl bg-slate-50/45 dark:bg-slate-950/10">
                <div className="sm:col-span-4 space-y-1">
                  <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wide">Image Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="Annual Day Carnival"
                    value={galleryForm.title}
                    onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-3 space-y-1">
                  <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wide">Category *</label>
                  <select
                    value={galleryForm.category}
                    onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 focus:outline-none"
                  >
                    <option value="Campus">Campus</option>
                    <option value="Sports">Sports</option>
                    <option value="Events">Events</option>
                    <option value="Classrooms">Classrooms</option>
                  </select>
                </div>
                <div className="sm:col-span-3 space-y-1">
                  <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wide">Image URL *</label>
                  <input
                    type="text"
                    required
                    placeholder="Paste Unsplash URL"
                    value={galleryForm.image}
                    onChange={(e) => setGalleryForm({ ...galleryForm, image: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2 self-end">
                  <button type="submit" className="w-full px-4 py-2 text-xs font-bold bg-green-600 text-white rounded-lg hover:bg-green-500 cursor-pointer">
                    Upload
                  </button>
                </div>
              </form>

              {/* Media gallery list */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {gallery.map((g) => (
                  <div key={g.id} className="relative group rounded-xl overflow-hidden bg-slate-100 border border-slate-200/50 dark:border-slate-800 aspect-square">
                    <img src={g.image} alt={g.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-green-400 font-bold">{g.category}</span>
                      <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold text-white line-clamp-1">{g.title}</p>
                        <button
                          onClick={() => deleteGalleryItem(g.id)}
                          className="p-1.5 bg-red-600 text-white hover:bg-red-500 rounded cursor-pointer"
                          title="Delete Media"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. EVENTS WORKSPACE */}
          {activeTab === "events" && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs text-slate-400">School Calendar Schedule</span>
                {!isAdding && (
                  <button
                    onClick={() => {
                      setIsAdding(true);
                      setEditingId(null);
                      setEventForm({
                        title: "",
                        date: "",
                        time: "",
                        location: "Main Campus Auditorium",
                        category: "Academic",
                        image: "",
                        description: ""
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-green-600 text-white hover:bg-green-500 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" /> Schedule Event
                  </button>
                )}
              </div>

              {isAdding ? (
                /* Form */
                <form onSubmit={handleEventSubmit} className="space-y-4 border border-slate-200/50 dark:border-slate-800 p-5 rounded-2xl bg-slate-50/50 dark:bg-slate-950/20 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <span className="font-mono text-[10px] uppercase font-bold text-green-600 dark:text-green-400">
                      {editingId ? "Edit Event Parameters" : "Publish New Event details"}
                    </span>
                    <button type="button" onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-slate-600">
                      <X className="h-4.5 w-4.5" />
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Event Title *</label>
                      <input
                        type="text"
                        required
                        placeholder="Sports Carnival"
                        value={eventForm.title}
                        onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Category *</label>
                      <select
                        value={eventForm.category}
                        onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      >
                        <option value="Academic">Academic</option>
                        <option value="Sports">Sports</option>
                        <option value="Cultural">Cultural</option>
                        <option value="General">General</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Event Date *</label>
                      <input
                        type="date"
                        required
                        value={eventForm.date}
                        onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Event Time *</label>
                      <input
                        type="text"
                        required
                        placeholder="09:00 AM - 04:00 PM"
                        value={eventForm.time}
                        onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Location</label>
                      <input
                        type="text"
                        placeholder="Main Auditorium"
                        value={eventForm.location}
                        onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Event Poster Image URL</label>
                    <input
                      type="text"
                      placeholder="Paste Poster URL"
                      value={eventForm.image}
                      onChange={(e) => setEventForm({ ...eventForm, image: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Event Description</label>
                    <textarea
                      rows={3}
                      placeholder="Enter detailed description guidelines..."
                      value={eventForm.description}
                      onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                    ></textarea>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 border rounded-lg text-xs text-slate-500">Cancel</button>
                    <button type="submit" className="px-5 py-2 rounded-lg text-xs font-bold bg-green-600 hover:bg-green-500 text-white">Save Event</button>
                  </div>
                </form>
              ) : (
                /* Data table */
                <div className="overflow-x-auto border border-slate-200/50 dark:border-slate-800 rounded-2xl">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-950 font-mono text-[10px] uppercase text-slate-400 border-b border-slate-200/50 dark:border-slate-800">
                        <th className="p-4">Schedule Date</th>
                        <th className="p-4">Event Topic</th>
                        <th className="p-4">Location</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
                      {events.map((e) => (
                        <tr key={e.id} className="hover:bg-slate-50/55 dark:hover:bg-slate-950/10">
                          <td className="p-4 font-mono font-bold text-slate-800 dark:text-slate-200">{e.date}</td>
                          <td className="p-4 font-semibold text-slate-850 dark:text-slate-100">
                            <span>{e.title}</span>
                            <span className="block font-mono text-[9px] uppercase text-green-600 dark:text-green-400">{e.category}</span>
                          </td>
                          <td className="p-4 text-slate-400">{e.location}</td>
                          <td className="p-4 text-right space-x-2">
                            <button onClick={() => startEditEvent(e)} className="p-1.5 rounded bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"><Edit className="h-3.5 w-3.5" /></button>
                            <button onClick={() => deleteEvent(e.id)} className="p-1.5 rounded bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* 6. NOTICES WORKSPACE */}
          {activeTab === "notices" && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs text-slate-400">Official Board Announcements</span>
                {!isAdding && (
                  <button
                    onClick={() => {
                      setIsAdding(true);
                      setEditingId(null);
                      setNoticeForm({
                        title: "",
                        content: "",
                        category: "General",
                        isImportant: false
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-green-600 text-white hover:bg-green-500 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" /> Write Notice
                  </button>
                )}
              </div>

              {isAdding ? (
                /* Form */
                <form onSubmit={handleNoticeSubmit} className="space-y-4 border border-slate-200/50 dark:border-slate-800 p-5 rounded-2xl bg-slate-50/50 dark:bg-slate-950/20 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <span className="font-mono text-[10px] uppercase font-bold text-green-600 dark:text-green-400">
                      {editingId ? "Edit Bulletin Notice" : "Write Official Notice"}
                    </span>
                    <button type="button" onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-slate-600">
                      <X className="h-4.5 w-4.5" />
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Notice Title *</label>
                      <input
                        type="text"
                        required
                        placeholder="Autumn routine schedules..."
                        value={noticeForm.title}
                        onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Category *</label>
                      <select
                        value={noticeForm.category}
                        onChange={(e) => setNoticeForm({ ...noticeForm, category: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none"
                      >
                        <option value="Academic">Academic</option>
                        <option value="Sports">Sports</option>
                        <option value="Admission">Admission</option>
                        <option value="General">General</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="isImportant"
                      checked={noticeForm.isImportant}
                      onChange={(e) => setNoticeForm({ ...noticeForm, isImportant: e.target.checked })}
                      className="rounded text-green-600 h-4 w-4"
                    />
                    <label htmlFor="isImportant" className="text-xs font-semibold text-red-600 select-none">
                      Mark as urgently important (Highlights board in crimson layout)
                    </label>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Notice Content Body *</label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Write official administration message here..."
                      value={noticeForm.content}
                      onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none leading-relaxed"
                    ></textarea>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 border rounded-lg text-xs text-slate-500">Cancel</button>
                    <button type="submit" className="px-5 py-2 rounded-lg text-xs font-bold bg-green-600 hover:bg-green-500 text-white">Publish Notice</button>
                  </div>
                </form>
              ) : (
                /* Table list */
                <div className="overflow-x-auto border border-slate-200/50 dark:border-slate-800 rounded-2xl">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-950 font-mono text-[10px] uppercase text-slate-400 border-b border-slate-200/50 dark:border-slate-800">
                        <th className="p-4">Publish Date</th>
                        <th className="p-4">Title Bulletin</th>
                        <th className="p-4">Category</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
                      {notices.map((n) => (
                        <tr key={n.id} className={`hover:bg-slate-50/55 dark:hover:bg-slate-950/10 ${n.isImportant ? "bg-red-50/20" : ""}`}>
                          <td className="p-4 font-mono text-slate-400">{n.date}</td>
                          <td className="p-4 font-semibold">
                            <div className="flex items-center gap-1.5">
                              {n.isImportant && <span className="h-2 w-2 rounded-full bg-red-500 animate-ping"></span>}
                              <span className={n.isImportant ? "text-red-700 dark:text-red-400 font-bold" : "text-slate-850 dark:text-slate-100"}>{n.title}</span>
                            </div>
                          </td>
                          <td className="p-4 font-mono text-[10px] uppercase font-bold text-slate-500">{n.category}</td>
                          <td className="p-4 text-right space-x-2">
                            <button onClick={() => startEditNotice(n)} className="p-1.5 rounded bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"><Edit className="h-3.5 w-3.5" /></button>
                            <button onClick={() => deleteNotice(n.id)} className="p-1.5 rounded bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"><Trash2 className="h-3.5 w-3.5" /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* 7. CONTACT MESSAGES */}
          {activeTab === "contacts" && (
            <div className="space-y-6 animate-fade-in">
              <span className="font-mono text-xs text-slate-400 block border-b pb-2">Incoming Support & Help Inquiries</span>
              
              <div className="space-y-4">
                {contacts.length === 0 ? (
                  <p className="text-center py-8 text-xs text-slate-400 font-mono border border-dashed rounded-xl">No inquiries found.</p>
                ) : (
                  [...contacts].sort((a, b) => (a.isRead ? 1 : 0) - (b.isRead ? 1 : 0)).map((m) => (
                    <div
                      key={m.id}
                      className={`p-5 rounded-2xl border flex flex-col gap-3 transition-all ${
                        m.isRead
                          ? "bg-slate-50/50 dark:bg-slate-950/10 border-slate-200/50 dark:border-slate-850"
                          : "bg-green-50/15 border-green-200 dark:border-green-950/50 shadow-sm"
                      }`}
                    >
                      {/* Name / Date header */}
                      <div className="flex flex-wrap justify-between items-start gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            {!m.isRead && <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-ping"></span>}
                            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{m.name}</h4>
                          </div>
                          <span className="text-[10px] font-mono text-slate-400">{m.email} | {m.phone || "No Phone"}</span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400">{new Date(m.date).toLocaleDateString()}</span>
                      </div>

                      {/* Content */}
                      <div className="p-3 bg-white dark:bg-slate-950/40 rounded-xl border border-slate-100 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-350">
                        <span className="block font-bold text-slate-900 dark:text-white font-mono text-[10px] uppercase mb-1">Subject: {m.subject}</span>
                        <p className="leading-relaxed whitespace-pre-wrap">{m.message}</p>
                      </div>

                      {/* Actions */}
                      <div className="flex justify-end gap-2 text-xs">
                        {!m.isRead && (
                          <button
                            onClick={() => markMessageAsRead(m.id)}
                            className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-lg cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" /> Mark as Read
                          </button>
                        )}
                        <button
                          onClick={() => deleteContactMessage(m.id)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400 hover:bg-red-600 hover:text-white rounded-lg cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Delete Message
                        </button>
                      </div>

                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* 8. ADMISSIONS REQUESTS */}
          {activeTab === "admissions" && (
            <div className="space-y-6 animate-fade-in">
              <span className="font-mono text-xs text-slate-400 block border-b pb-2">Student Enrollment Applications</span>
              
              <div className="space-y-4">
                {admissions.length === 0 ? (
                  <p className="text-center py-8 text-xs text-slate-400 font-mono border border-dashed rounded-xl">No enrollment requests recorded.</p>
                ) : (
                  admissions.map((a) => (
                    <div
                      key={a.id}
                      className="p-5 rounded-2xl border border-slate-200/50 dark:border-slate-850 bg-slate-50/30 dark:bg-slate-950/5 flex flex-col gap-4 shadow-xs"
                    >
                      {/* Title header */}
                      <div className="flex flex-wrap justify-between items-center gap-2 pb-2.5 border-b border-slate-100 dark:border-slate-800">
                        <div>
                          <span className="text-[10px] font-mono text-slate-400">APPLICATION REGISTER: {a.id}</span>
                          <h4 className="font-display font-extrabold text-base text-slate-900 dark:text-white mt-0.5">{a.studentName}</h4>
                        </div>
                        
                        {/* Status badge */}
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase ${
                          a.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : a.status === "approved"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}>
                          {a.status}
                        </span>
                      </div>

                      {/* Bio Details */}
                      <div className="grid sm:grid-cols-3 gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
                        <div>
                          <span className="text-[9px] uppercase tracking-wide text-slate-400 block font-semibold">Target Grade</span>
                          <span className="text-slate-850 dark:text-slate-200 font-sans text-sm font-bold">{a.grade}</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase tracking-wide text-slate-400 block font-semibold">Parent Contact</span>
                          <span className="text-slate-850 dark:text-slate-200 font-sans text-sm font-semibold block">{a.parentName}</span>
                          <span>{a.phone} | {a.email}</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase tracking-wide text-slate-400 block font-semibold">Home Address</span>
                          <span className="text-slate-850 dark:text-slate-200 font-sans font-medium line-clamp-1">{a.address || "No Address"}</span>
                          <span>DOB: {a.dob || "N/A"}</span>
                        </div>
                      </div>

                      {/* Control row */}
                      <div className="flex justify-between items-center pt-3 border-t border-slate-100 dark:border-slate-800">
                        <span className="text-[10px] font-mono text-slate-400">Date Logged: {new Date(a.date).toLocaleDateString()}</span>
                        
                        <div className="flex items-center gap-2">
                          {a.status === "pending" && (
                            <>
                              <button
                                onClick={() => updateAdmissionStatus(a.id, "approved")}
                                className="px-3.5 py-1.5 rounded-lg bg-green-600 hover:bg-green-500 text-white font-semibold text-xs flex items-center gap-1 cursor-pointer"
                              >
                                <Check className="h-3.5 w-3.5" /> Approve
                              </button>
                              <button
                                onClick={() => updateAdmissionStatus(a.id, "rejected")}
                                className="px-3.5 py-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-600 dark:bg-red-950/20 dark:text-red-400 font-semibold text-xs flex items-center gap-1 cursor-pointer"
                              >
                                <X className="h-3.5 w-3.5" /> Reject
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => deleteAdmission(a.id)}
                            className="p-1.5 rounded bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                            title="Delete entry"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </main>

      </div>
    </div>
  );
}
