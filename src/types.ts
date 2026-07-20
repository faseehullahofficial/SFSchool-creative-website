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

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
}
