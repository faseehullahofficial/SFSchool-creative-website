import React, { useState, useEffect } from "react";
import { apiService } from "../services/api";
import { Course, Teacher } from "../types";
import { Search, Clock, FileText, User, X, CheckSquare, Layers } from "lucide-react";

interface CoursesProps {
  searchQuery: string;
}

export default function Courses({ searchQuery }: CoursesProps) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  // Syllabus Drawer State
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [courseList, teacherList] = await Promise.all([
          apiService.getCourses(),
          apiService.getTeachers()
        ]);
        setCourses(courseList);
        setTeachers(teacherList);
      } catch (e) {
        console.error("Failed to load courses or teachers", e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const categories = ["All", "Science", "Mathematics", "Technology", "Humanities"];

  // Filter logic
  const filteredCourses = courses.filter((c) => {
    const matchesCategory = selectedCategory === "All" || c.category === selectedCategory;
    const matchesSearch = searchQuery
      ? c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.code.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return matchesCategory && matchesSearch;
  });

  const getTeacherName = (tid: string) => {
    const teacher = teachers.find((t) => t.id === tid);
    return teacher ? teacher.name : "Unassigned Faculty";
  };

  const getTeacherImage = (tid: string) => {
    const teacher = teachers.find((t) => t.id === tid);
    return teacher ? teacher.image : "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300";
  };

  const getTeacherRole = (tid: string) => {
    const teacher = teachers.find((t) => t.id === tid);
    return teacher ? teacher.designation : "Faculty";
  };

  return (
    <section id="courses" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="font-mono text-xs font-bold uppercase text-green-600 dark:text-green-400 tracking-widest">
            Academic Programs
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
            Curated Curriculum for Global Excellence.
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-500 dark:text-slate-400">
            Browse our core and elective subjects. Explore comprehensive lesson structures, textbook guides, and assignments.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl font-sans text-sm font-semibold tracking-wide transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-green-600 text-white shadow-md shadow-green-600/15"
                  : "bg-slate-200/50 text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Courses Listing Grid */}
        {loading ? (
          <div className="grid sm:md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white dark:bg-slate-900 h-96 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
            <p className="text-slate-400 text-sm font-sans">
              No academic programs found matching your filters.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((c) => (
              <div
                key={c.id}
                className="group flex flex-col bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200/50 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
              >
                {/* Image header */}
                <div className="relative h-48 bg-slate-100 dark:bg-slate-800">
                  <img
                    src={c.image}
                    alt={c.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  {/* Category overlay */}
                  <span className="absolute top-4 right-4 px-2.5 py-1 rounded-md bg-green-500 text-white font-mono text-[10px] uppercase tracking-wider shadow-md">
                    {c.category}
                  </span>

                  {/* Course code */}
                  <span className="absolute bottom-4 left-4 px-2.5 py-1 rounded-md bg-slate-900/85 text-white font-mono text-[10px] tracking-wider uppercase backdrop-blur-sm">
                    {c.code}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors line-clamp-1">
                      {c.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                      {c.description}
                    </p>
                    
                    {/* Meta info row */}
                    <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400 font-mono py-2 border-y border-slate-100 dark:border-slate-850">
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-green-500" />
                        <span>{c.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Layers className="h-3.5 w-3.5 text-green-500" />
                        <span>{c.syllabus.length} Chapters</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 flex items-center justify-between gap-4">
                    {/* Faculty profile preview */}
                    <div className="flex items-center gap-2">
                      <img
                        src={getTeacherImage(c.teacherId)}
                        alt={getTeacherName(c.teacherId)}
                        referrerPolicy="no-referrer"
                        className="h-8 w-8 rounded-full object-cover border border-slate-200 dark:border-slate-800"
                      />
                      <div className="flex flex-col">
                        <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 leading-tight">
                          {getTeacherName(c.teacherId)}
                        </span>
                        <span className="text-[9px] text-slate-400 font-mono leading-none">Instructor</span>
                      </div>
                    </div>

                    {/* View Details CTA */}
                    <button
                      onClick={() => setActiveCourse(c)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-green-600 hover:text-white dark:text-green-400 hover:bg-green-600 border border-green-500/30 dark:border-green-500/20 hover:border-green-600 transition-all cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Syllabus</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Syllabus Drawer / Modal */}
        {activeCourse && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex justify-end transition-all"
            onClick={() => setActiveCourse(null)}
          >
            <div
              className="w-full max-w-lg bg-white dark:bg-slate-900 h-full p-6 sm:p-8 overflow-y-auto flex flex-col justify-between shadow-2xl relative border-l border-slate-200/50 dark:border-slate-800"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Drawer Content */}
              <div className="space-y-6">
                {/* Header row */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                  <span className="font-mono text-xs font-bold text-green-600 dark:text-green-400 uppercase tracking-widest">
                    Course Outline ({activeCourse.code})
                  </span>
                  <button
                    onClick={() => setActiveCourse(null)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Course Banner details */}
                <div className="space-y-3">
                  <h3 className="font-display font-extrabold text-2xl text-slate-950 dark:text-white">
                    {activeCourse.title}
                  </h3>
                  <div className="flex gap-4 text-xs font-mono font-medium text-slate-400">
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 uppercase">
                      {activeCourse.category}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                      Duration: {activeCourse.duration}
                    </span>
                  </div>
                  <p className="font-sans text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
                    {activeCourse.description}
                  </p>
                </div>

                {/* Teacher Profile */}
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/40 border border-slate-200/40 dark:border-slate-800/60 flex items-center gap-4">
                  <img
                    src={getTeacherImage(activeCourse.teacherId)}
                    alt={getTeacherName(activeCourse.teacherId)}
                    referrerPolicy="no-referrer"
                    className="h-14 w-14 rounded-full object-cover border border-slate-300 dark:border-slate-700"
                  />
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-green-600 dark:text-green-400 block">
                      Lead Instructor
                    </span>
                    <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
                      {getTeacherName(activeCourse.teacherId)}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {getTeacherRole(activeCourse.teacherId)}
                    </p>
                  </div>
                </div>

                {/* Syllabus Modules */}
                <div className="space-y-3">
                  <h4 className="font-display font-bold text-sm tracking-tight text-slate-950 dark:text-white flex items-center gap-2">
                    <CheckSquare className="h-4 w-4 text-green-500" />
                    <span>Weekly Lesson Syllabus ({activeCourse.syllabus.length} Chapters)</span>
                  </h4>
                  
                  <div className="space-y-2.5">
                    {activeCourse.syllabus.map((chapter, idx) => (
                      <div
                        key={idx}
                        className="flex gap-3 p-3.5 rounded-lg bg-slate-100/50 dark:bg-slate-950/20 border border-slate-100 dark:border-slate-850"
                      >
                        <span className="font-mono text-xs font-bold text-green-600 dark:text-green-400 flex-shrink-0">
                          MODULE {idx + 1}:
                        </span>
                        <span className="font-sans text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300">
                          {chapter}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800 mt-6 flex justify-end">
                <button
                  onClick={() => {
                    setActiveCourse(null);
                    const el = document.getElementById("admission");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-5 py-3 rounded-xl bg-green-600 hover:bg-green-500 text-white font-semibold text-sm cursor-pointer shadow-md"
                >
                  Apply for this course
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
