import { uid } from '../utils/atsUtils';

export const createExperience = (o={}) => ({ id:uid(), role:'', company:'', location:'', startDate:'', endDate:'', current:false, bullets:[''], ...o });
export const createEducation  = (o={}) => ({ id:uid(), degree:'', field:'', institution:'', location:'', gpa:'', year:'', honors:'', ...o });
export const createCertification = (o={}) => ({ id:uid(), name:'', issuer:'', year:'', ...o });
export const createProject    = (o={}) => ({ id:uid(), name:'', description:'', url:'', technologies:[], ...o });

export const DEFAULT_RESUME = {
  title: 'My Resume',
  personal: { name:'Alexandra Chen', title:'Senior Software Engineer', email:'alex@email.com', phone:'+1 555-0100', location:'San Francisco, CA', linkedin:'linkedin.com/in/alexc', portfolio:'github.com/alexchen', website:'' },
  summary: 'Results-driven Software Engineer with 5+ years building scalable Python microservices and React applications. Proven track record in Agile environments, leading cross-functional teams to deliver high-impact features on time.',
  experience: [
    createExperience({ role:'Software Engineer II', company:'Stripe Inc.', location:'San Francisco, CA', startDate:'Jan 2022', endDate:'Present', current:true, bullets:['Led Python-based microservices architecture serving 2M+ users daily, reducing latency by 40%.','Implemented Agile sprint ceremonies and mentored junior engineers, improving team velocity by 34%.','Built React dashboard with real-time analytics, reducing support tickets by 28%.'] }),
    createExperience({ role:'Software Engineer', company:'Dropbox', location:'Remote', startDate:'Jun 2019', endDate:'Dec 2021', bullets:['Designed Docker-containerized services on AWS, cutting deployment time by 50%.','Optimized PostgreSQL query performance, reducing p95 latency from 800ms to 120ms.','Collaborated in Agile/Scrum teams to deliver features across 3 product lines.'] }),
  ],
  education: [ createEducation({ degree:'B.Sc.', field:'Computer Science', institution:'UC Berkeley', location:'Berkeley, CA', gpa:'3.87', year:'2019', honors:'Magna Cum Laude' }) ],
  skills: { technical:['Python','React','Node.js','PostgreSQL','Docker','AWS','TypeScript','GraphQL','Redis','Kubernetes'], soft:['Leadership','Agile','Communication','Problem Solving','Mentoring'], languages:['JavaScript','Python','SQL','Go'] },
  certifications: [ createCertification({ name:'AWS Solutions Architect', issuer:'Amazon', year:'2023' }), createCertification({ name:'Google Cloud Professional', issuer:'Google', year:'2022' }) ],
  projects: [],
  meta: { template:'classic', paperSize:'letter', fontSize:'medium', industry:'technology', experienceLevel:'senior' },
};
