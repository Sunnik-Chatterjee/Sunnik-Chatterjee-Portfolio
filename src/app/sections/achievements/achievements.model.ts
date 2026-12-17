export interface Achievement {
  id: string;
  number: string;
  title: string;
  issuer: string;
  description: string;

  type: 'Certification' | 'Training Badge' | 'Course Completion' | 'Recognition';
  skills?: readonly string[];
  score?: number;
  verificationLabel?: string;

  date?: string;
  credentialUrl?: string;
  image?: string;
}