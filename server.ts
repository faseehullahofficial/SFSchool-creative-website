import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { db } from "./server/db.js";

// We'll create a simple token auth system
const ADMIN_TOKEN = "mock-school-admin-jwt-token-key-2026";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // Log requests in dev
  app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
  });

  // Auth Middleware
  const requireAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader === `Bearer ${ADMIN_TOKEN}`) {
      next();
    } else {
      res.status(401).json({ error: "Unauthorized access. Admin privileges required." });
    }
  };

  // --- API ROUTES ---

  // Auth
  app.post("/api/auth/login", (req, res) => {
    const { username, password } = req.body;
    const admin = db.getAdminByUsername(username);
    
    if (admin && admin.passwordHash === password) {
      res.json({ token: ADMIN_TOKEN, user: { username: admin.username } });
    } else {
      res.status(401).json({ error: "Invalid username or password" });
    }
  });

  // Teachers
  app.get("/api/teachers", (req, res) => {
    res.json(db.getTeachers());
  });

  app.post("/api/teachers", requireAuth, (req, res) => {
    try {
      const { name, designation, department, qualification, experience, image, email, phone, bio } = req.body;
      if (!name || !designation || !department) {
        return res.status(400).json({ error: "Missing required fields: name, designation, department are required." });
      }
      const newTeacher = db.addTeacher({
        name,
        designation,
        department,
        qualification: qualification || "",
        experience: experience || "",
        image: image || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600",
        email: email || "",
        phone: phone || "",
        bio: bio || ""
      });
      res.status(201).json(newTeacher);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put("/api/teachers/:id", requireAuth, (req, res) => {
    const updated = db.updateTeacher(req.params.id, req.body);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: "Teacher not found" });
    }
  });

  app.delete("/api/teachers/:id", requireAuth, (req, res) => {
    const success = db.deleteTeacher(req.params.id);
    res.json({ success });
  });

  // Courses
  app.get("/api/courses", (req, res) => {
    res.json(db.getCourses());
  });

  app.post("/api/courses", requireAuth, (req, res) => {
    try {
      const { title, code, description, duration, teacherId, category, image, syllabus } = req.body;
      if (!title || !code || !category) {
        return res.status(400).json({ error: "Title, code, and category are required." });
      }
      const newCourse = db.addCourse({
        title,
        code,
        description: description || "",
        duration: duration || "1 Year",
        teacherId: teacherId || "",
        category,
        image: image || "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=600",
        syllabus: syllabus || []
      });
      res.status(201).json(newCourse);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put("/api/courses/:id", requireAuth, (req, res) => {
    const updated = db.updateCourse(req.params.id, req.body);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: "Course not found" });
    }
  });

  app.delete("/api/courses/:id", requireAuth, (req, res) => {
    const success = db.deleteCourse(req.params.id);
    res.json({ success });
  });

  // Gallery
  app.get("/api/gallery", (req, res) => {
    res.json(db.getGallery());
  });

  app.post("/api/gallery", requireAuth, (req, res) => {
    try {
      const { title, category, image } = req.body;
      if (!title || !category || !image) {
        return res.status(400).json({ error: "Title, category, and image URL are required." });
      }
      const newItem = db.addGalleryItem({ title, category, image });
      res.status(201).json(newItem);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete("/api/gallery/:id", requireAuth, (req, res) => {
    const success = db.deleteGalleryItem(req.params.id);
    res.json({ success });
  });

  // Events
  app.get("/api/events", (req, res) => {
    res.json(db.getEvents());
  });

  app.post("/api/events", requireAuth, (req, res) => {
    try {
      const { title, date, time, location, description, image, category } = req.body;
      if (!title || !date || !time) {
        return res.status(400).json({ error: "Title, date, and time are required." });
      }
      const newEvent = db.addEvent({
        title,
        date,
        time,
        location: location || "Main Campus",
        description: description || "",
        image: image || "https://images.unsplash.com/photo-1502904580116-24951b92403f?auto=format&fit=crop&q=80&w=600",
        category: category || "Academic"
      });
      res.status(201).json(newEvent);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put("/api/events/:id", requireAuth, (req, res) => {
    const updated = db.updateEvent(req.params.id, req.body);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: "Event not found" });
    }
  });

  app.delete("/api/events/:id", requireAuth, (req, res) => {
    const success = db.deleteEvent(req.params.id);
    res.json({ success });
  });

  // Notices
  app.get("/api/notices", (req, res) => {
    res.json(db.getNotices());
  });

  app.post("/api/notices", requireAuth, (req, res) => {
    try {
      const { title, content, category, isImportant } = req.body;
      if (!title || !content) {
        return res.status(400).json({ error: "Title and content are required." });
      }
      const newNotice = db.addNotice({
        title,
        content,
        category: category || "General",
        isImportant: !!isImportant
      });
      res.status(201).json(newNotice);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put("/api/notices/:id", requireAuth, (req, res) => {
    const updated = db.updateNotice(req.params.id, req.body);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: "Notice not found" });
    }
  });

  app.delete("/api/notices/:id", requireAuth, (req, res) => {
    const success = db.deleteNotice(req.params.id);
    res.json({ success });
  });

  // Contacts (Messages)
  app.get("/api/contacts", requireAuth, (req, res) => {
    res.json(db.getContacts());
  });

  app.post("/api/contacts", (req, res) => {
    try {
      const { name, email, phone, subject, message } = req.body;
      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required." });
      }
      const newMessage = db.addContact({
        name,
        email,
        phone: phone || "",
        subject: subject || "General Inquiry",
        message
      });
      res.status(201).json(newMessage);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put("/api/contacts/:id/read", requireAuth, (req, res) => {
    const updated = db.markContactAsRead(req.params.id);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: "Message not found" });
    }
  });

  app.delete("/api/contacts/:id", requireAuth, (req, res) => {
    const success = db.deleteContact(req.params.id);
    res.json({ success });
  });

  // Admissions (Requests)
  app.get("/api/admissions", requireAuth, (req, res) => {
    res.json(db.getAdmissions());
  });

  app.post("/api/admissions", (req, res) => {
    try {
      const { studentName, parentName, email, phone, grade, dob, address } = req.body;
      if (!studentName || !parentName || !email || !phone || !grade) {
        return res.status(400).json({ error: "Missing required registration details: studentName, parentName, email, phone, and grade are required." });
      }
      const newRequest = db.addAdmission({
        studentName,
        parentName,
        email,
        phone,
        grade,
        dob: dob || "",
        address: address || ""
      });
      res.status(201).json(newRequest);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put("/api/admissions/:id/status", requireAuth, (req, res) => {
    const { status } = req.body;
    if (status !== "pending" && status !== "approved" && status !== "rejected") {
      return res.status(400).json({ error: "Invalid status: must be pending, approved, or rejected." });
    }
    const updated = db.updateAdmissionStatus(req.params.id, status);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: "Admission request not found" });
    }
  });

  app.delete("/api/admissions/:id", requireAuth, (req, res) => {
    const success = db.deleteAdmission(req.params.id);
    res.json({ success });
  });

  // Stats for Admin Panel
  app.get("/api/stats", requireAuth, (req, res) => {
    const coursesCount = db.getCourses().length;
    const teachersCount = db.getTeachers().length;
    const galleryCount = db.getGallery().length;
    const eventsCount = db.getEvents().length;
    const noticesCount = db.getNotices().length;
    
    const contacts = db.getContacts();
    const unreadMessagesCount = contacts.filter(c => !c.isRead).length;
    
    const admissions = db.getAdmissions();
    const pendingAdmissionsCount = admissions.filter(a => a.status === "pending").length;

    res.json({
      courses: coursesCount,
      teachers: teachersCount,
      gallery: galleryCount,
      events: eventsCount,
      notices: noticesCount,
      unreadMessages: unreadMessagesCount,
      pendingAdmissions: pendingAdmissionsCount
    });
  });

  // Static Testimonials API
  app.get("/api/testimonials", (req, res) => {
    res.json([
      {
        id: 1,
        name: "Jessica Taylor",
        role: "Parent",
        text: "Enrolling our son here has been the best decision we have ever made. The academic curriculum is top-notch, but what truly sets it apart is the genuine care and attention teachers give to each child.",
        rating: 5
      },
      {
        id: 2,
        name: "Robert Chen",
        role: "Alumni (Class of 2024)",
        text: "The web development and coding clubs prepared me so well for my computer science major in university. The teachers here don't just teach for grades—they inspire real interest in the subjects.",
        rating: 5
      },
      {
        id: 3,
        name: "Dr. Amanda Ross",
        role: "Parent & University Professor",
        text: "The science facilities and laboratory spaces are state-of-the-art. My daughter's scientific research project won high acclaim at the state fair, thanks directly to the principal's personal mentorship.",
        rating: 5
      }
    ]);
  });

  // Serve static assets/build files
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Failed to start server:", err);
});
