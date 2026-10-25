import { EducationInfo } from '../types/portfolio';

export const PARTH_PROFILE = {
  name: 'Parth Singh',
  title: 'Systems & Local-First AI Engineer',
  location: 'Indianapolis, IN',
  email: 'psingh@uindy.edu',
  github: 'https://github.com/Ps23102004',
  githubHandle: 'Ps23102004',
  linkedin: 'https://www.linkedin.com/in/parth-singh-8310bb402',
  status: 'Open to Summer 2027 Systems / ML Internships',
  thesis: 'I build local-first AI tools and report where each one fails.',
  shortBio:
    'Undergraduate computer scientist specializing in low-latency systems (Rust, WebGPU, SIMD), deterministic evaluation harnesses, and edge perception models. Contract engineer at Handshake AI designing LLM evaluation benchmarks.',

  heroStats: [
    { label: 'Timeline Playback', value: '4K @ 120 FPS', detail: '<8.3ms frame budget in Cutroom' },
    { label: 'Adversarial FAR', value: '0.00%', detail: '1,000 lookalike trials in same' },
    { label: 'LLM Eval Harnesses', value: '4,500+', detail: 'pass@1 & pass@5 benchmark suites' },
    { label: 'Edge Vision Budget', value: '15W / 42 FPS', detail: 'TensorRT INT8 on FarmBot capstone' },
  ],

  terminalBio: {
    user: 'parth@system',
    os: 'Darwin 27.0.0 (Apple Silicon / Linux POSIX)',
    uptime: 'CSCI 496 Senior Capstone · Active',
    focus: 'Local-First Inference · High-Throughput Graphics · Deterministic Benchmarking',
    shell: 'zsh / rustc / cargo / python3.12 / nvcc',
  },
};

export const EDUCATION_DATA: EducationInfo = {
  institution: 'University of Indianapolis',
  degree: 'B.S. in Computer Science',
  focus: 'Machine Learning & Data Science Focus',
  gpa: '3.16',
  period: 'Expected August 2027',
  location: 'Indianapolis, IN',
  highlights: [
    'R.B. Annis School of Engineering DesignSpine participant (multidisciplinary project-based engineering per academic year)',
    'Coursework: Operating Systems, Low-Level Systems Programming, Machine Learning, Computer Vision, Algorithms & Data Structures',
    'Student Member: ACM (Association for Computing Machinery), IEEE Computer Society',
  ],
  memberships: ['ACM Student Member', 'IEEE Computer Society Member'],
};
