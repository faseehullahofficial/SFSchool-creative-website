import axios from "axios";
import {
  Teacher,
  Course,
  GalleryItem,
  SchoolEvent,
  Notice,
  ContactMessage,
  AdmissionRequest,
  Testimonial
} from "../types";

const API_BASE = "/api";

// Create an Axios instance with standard config
const client = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

// Auto-inject auth header if token exists in localStorage
client.interceptors.request.use((config) => {
  const token = localStorage.getItem("admin_token");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const apiService = {
  // Authentication
  async login(credentials: { username: string; password?: string }) {
    const res = await client.post("/auth/login", credentials);
    return res.data; // { token: string, user: { username: string } }
  },

  // Teachers
  async getTeachers(): Promise<Teacher[]> {
    const res = await client.get("/teachers");
    return res.data;
  },
  async addTeacher(teacher: Omit<Teacher, "id">): Promise<Teacher> {
    const res = await client.post("/teachers", teacher);
    return res.data;
  },
  async updateTeacher(id: string, teacher: Partial<Teacher>): Promise<Teacher> {
    const res = await client.put(`/teachers/${id}`, teacher);
    return res.data;
  },
  async deleteTeacher(id: string): Promise<{ success: boolean }> {
    const res = await client.delete(`/teachers/${id}`);
    return res.data;
  },

  // Courses
  async getCourses(): Promise<Course[]> {
    const res = await client.get("/courses");
    return res.data;
  },
  async addCourse(course: Omit<Course, "id">): Promise<Course> {
    const res = await client.post("/courses", course);
    return res.data;
  },
  async updateCourse(id: string, course: Partial<Course>): Promise<Course> {
    const res = await client.put(`/courses/${id}`, course);
    return res.data;
  },
  async deleteCourse(id: string): Promise<{ success: boolean }> {
    const res = await client.delete(`/courses/${id}`);
    return res.data;
  },

  // Gallery
  async getGallery(): Promise<GalleryItem[]> {
    const res = await client.get("/gallery");
    return res.data;
  },
  async addGalleryItem(item: Omit<GalleryItem, "id" | "date">): Promise<GalleryItem> {
    const res = await client.post("/gallery", item);
    return res.data;
  },
  async deleteGalleryItem(id: string): Promise<{ success: boolean }> {
    const res = await client.delete(`/gallery/${id}`);
    return res.data;
  },

  // Events
  async getEvents(): Promise<SchoolEvent[]> {
    const res = await client.get("/events");
    return res.data;
  },
  async addEvent(event: Omit<SchoolEvent, "id">): Promise<SchoolEvent> {
    const res = await client.post("/events", event);
    return res.data;
  },
  async updateEvent(id: string, event: Partial<SchoolEvent>): Promise<SchoolEvent> {
    const res = await client.put(`/events/${id}`, event);
    return res.data;
  },
  async deleteEvent(id: string): Promise<{ success: boolean }> {
    const res = await client.delete(`/events/${id}`);
    return res.data;
  },

  // Notices
  async getNotices(): Promise<Notice[]> {
    const res = await client.get("/notices");
    return res.data;
  },
  async addNotice(notice: Omit<Notice, "id" | "date">): Promise<Notice> {
    const res = await client.post("/notices", notice);
    return res.data;
  },
  async updateNotice(id: string, notice: Partial<Notice>): Promise<Notice> {
    const res = await client.put(`/notices/${id}`, notice);
    return res.data;
  },
  async deleteNotice(id: string): Promise<{ success: boolean }> {
    const res = await client.delete(`/notices/${id}`);
    return res.data;
  },

  // Contact Messages
  async getContacts(): Promise<ContactMessage[]> {
    const res = await client.get("/contacts");
    return res.data;
  },
  async sendContactMessage(msg: Omit<ContactMessage, "id" | "date" | "isRead">): Promise<ContactMessage> {
    const res = await client.post("/contacts", msg);
    return res.data;
  },
  async markContactRead(id: string): Promise<ContactMessage> {
    const res = await client.put(`/contacts/${id}/read`);
    return res.data;
  },
  async deleteContact(id: string): Promise<{ success: boolean }> {
    const res = await client.delete(`/contacts/${id}`);
    return res.data;
  },

  // Admissions
  async getAdmissions(): Promise<AdmissionRequest[]> {
    const res = await client.get("/admissions");
    return res.data;
  },
  async submitAdmission(req: Omit<AdmissionRequest, "id" | "date" | "status">): Promise<AdmissionRequest> {
    const res = await client.post("/admissions", req);
    return res.data;
  },
  async updateAdmissionStatus(id: string, status: "pending" | "approved" | "rejected"): Promise<AdmissionRequest> {
    const res = await client.put(`/admissions/${id}/status`, { status });
    return res.data;
  },
  async deleteAdmission(id: string): Promise<{ success: boolean }> {
    const res = await client.delete(`/admissions/${id}`);
    return res.data;
  },

  // Dynamic Testimonials
  async getTestimonials(): Promise<Testimonial[]> {
    const res = await client.get("/testimonials");
    return res.data;
  },

  // Stats
  async getStats() {
    const res = await client.get("/stats");
    return res.data; // { courses, teachers, gallery, events, notices, unreadMessages, pendingAdmissions }
  },
};
