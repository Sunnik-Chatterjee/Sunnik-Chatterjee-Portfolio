import { Achievement } from './achievements.model';

const credly = 'https://www.credly.com/badges/';

export const ACHIEVEMENTS: readonly Achievement[] = [
  {
    id: 'ai-900',
    number: '001',
    title: 'Microsoft Certified: Azure AI Fundamentals (AI-900)',
    issuer: 'Microsoft',
    type: 'Certification',
    description: 'Demonstrated foundational knowledge of artificial intelligence, machine learning concepts and Microsoft Azure AI services.',
    score: 877,
    image: 'images/credentials/microsoft-ai-900.webp',
    credentialUrl: credly + 'a6193b3d-3ff9-4442-a2fb-730f738f1524/public_url',
  },
  {
    id: 'aws-microservices',
    number: '002',
    title: 'AWS Academy Graduate - Microservices and CI/CD Pipeline Builder - Training Badge',
    issuer: 'Amazon Web Services Training and Certification',
    type: 'Training Badge',
    description: 'Completed the AWS Academy Lab Project on Microservices and CI/CD Pipeline Builder, gaining practical exposure to microservices and automated continuous integration and continuous delivery pipelines using AWS CodePipeline.',
    skills: ['AWS CodePipeline', 'Continuous Integration', 'Continuous Delivery', 'Microservices'],
    image: 'images/credentials/aws-microservices-cicd.webp',
    credentialUrl: credly + 'ecd6963a-7edf-491c-9248-37438647208f/public_url',
  },
  {
    id: 'rh124',
    number: '003',
    title: 'Red Hat System Administration I (RH124)',
    issuer: 'Red Hat',
    type: 'Course Completion',
    description: 'Completed Red Hat System Administration I training, developing foundational Linux system administration and command-line skills.',
    image: 'images/credentials/redhat-rh124.webp',
    credentialUrl: credly + '04a6287e-5ff3-4a27-a5f5-6c9b497d2126/public_url',
    verificationLabel: 'Verify Attendance',
  },
  {
    id: 'hackerrank-cpp',
    number: '004',
    title: '5-Star C++ Programming',
    issuer: 'HackerRank',
    type: 'Recognition',
    description: 'Achieved a five-star rating in C++ programming on HackerRank.',
    image: 'images/credentials/hackerrank.webp',
  },
  {
    id: 'sap-backend',
    number: '005',
    title: 'SAP Certified - Backend Developer - SAP Cloud Application Programming Model',
    issuer: 'SAP',
    type: 'Certification',
    description: 'Demonstrated how to design and implement side-by-side extensions for SAP applications using the SAP Cloud Application Programming Model on SAP Business Technology Platform.',
    image: 'images/credentials/sap-backend.webp',
    credentialUrl: credly + '4c63f429-b654-4827-9b09-0f653156d5c9/public_url',
  },
];
