export interface DocumentType {
  id: string;
  name: string;
  description: string;
  required: boolean;
  icon: string;
}

export interface UserDocument {
  id: string;
  documentType: string;
  fileName: string;
  uploadDate: string;
  status: 'pending' | 'approved' | 'rejected';
  fileUrl?: string;
}

export interface Step {
  id: number;
  title: string;
  description: string;
  icon: string;
  completed: boolean;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  name: string;
  position: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}
