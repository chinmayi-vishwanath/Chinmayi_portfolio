const express = require('express');
const path = require('path');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// In-memory store for contact form submissions
const contactMessages = [];

// Candidate Data Source (Grounded from Chinmayi V V's Resume)
const portfolioData = {
  profile: {
    name: "Chinmayi V V",
    title: "AI/ML Engineer & 5G/6G Wireless Networks Researcher",
    tagline: "Bridging Artificial Intelligence with Emerging 5G/6G Wireless Communication Architectures",
    objective: "Motivated AI/ML student with research experience in 5G/6G technologies through a 6-month internship at IIIT-Bangalore, seeking an opportunity to apply my analytical, programming, and problem-solving skills in real-world projects.",
    contact: {
      phone: "+91 7676174764",
      email: "chinmayivishwanathgowda@gmail.com",
      linkedin: "https://www.linkedin.com/in/chinmayi-v-gowda/",
      github: "https://github.com/chinmayi-vishwanath",
      address: "SS Samhita, Spring Valley Layout, Whitefield, Bengaluru - 560066",
      languages: ["English (Fluent)", "Kannada (Fluent)"]
    },
    stats: {
      cgpa: "9.06 / 10",
      internshipDuration: "6 Months at IIIT-B",
      aiAccuracy: "89%+",
      projectsCompleted: "2 High-Impact Projects"
    }
  },
  experience: [
    {
      id: "iiitb-intern",
      role: "Project Intern - Wireless Systems Research",
      organization: "International Institute of Information Technology Bangalore (IIIT-Bangalore)",
      location: "Bengaluru, KA",
      period: "Jan 2026 - July 2026",
      highlights: [
        "Contributed to cutting-edge research projects related to 5G Advanced and emerging 6G technologies.",
        "Studied 5G NR architecture, RAN, NTN (Non-Terrestrial Networks), and wireless communication systems.",
        "Performed technical analysis of communication protocols, spectrum utilization, and network performance evaluation.",
        "Worked with key concepts such as OFDM, modulation/demodulation techniques, and network optimization.",
        "Assisted in high-level technical documentation, research papers, and academic presentations."
      ],
      tags: ["5G NR", "6G Concepts", "srsRAN", "RAN Architecture", "NTN", "OFDM", "Wireless Networks"]
    }
  ],
  education: [
    {
      id: "msec-be",
      degree: "Bachelor of Engineering (B.E.)",
      major: "Artificial Intelligence and Machine Learning",
      institution: "MS Engineering College",
      location: "Bengaluru, KA",
      period: "December 2022 - 2026",
      score: "Cumulative GPA: 9.06 / 10",
      details: "Specialized in Deep Learning, Computer Vision, Data Structures, Algorithms, and Neural Networks."
    },
    {
      id: "brilliant-pu",
      degree: "Pre-University Education (PCMB)",
      major: "Physics, Chemistry, Mathematics, Biology",
      institution: "Brilliant PU College",
      location: "Hassan, KA",
      period: "2020 - 2022",
      score: "Pre University Board: 91.3%",
      details: "Solid foundation in advanced mathematics, analytical reasoning, and scientific principles."
    }
  ],
  projects: [
    {
      id: "srsran-lte",
      title: "Private 4G LTE Network Deployment Using srsRAN",
      category: "telecom",
      date: "May 2026",
      summary: "End-to-end deployment of a private cellular 4G LTE network on Ubuntu Linux integrated with real-time video streaming.",
      image: "/assets/project_srsran.jpg",
      description: "Successfully configured and deployed a full-stack private 4G LTE cellular network using srsRAN software suite on Ubuntu Linux. Integrated an IP camera over the LTE wireless link for real-time video stream transmission. Configured core LTE components including EPC (Evolved Packet Core), eNodeB base station, and User Equipment (UE). Conducted wireless packet analysis, throughput testing, and network troubleshooting.",
      techStack: ["srsRAN", "4G LTE", "Ubuntu Linux", "EPC / eNodeB", "IP Camera / Video Streaming", "Wireshark", "Network Protocols"],
      links: {
        github: "https://github.com/chinmayi-vishwanath",
        demo: "#"
      }
    },
    {
      id: "brain-mri-ai",
      title: "Brain MRI Tumor Detection & Medication System",
      category: "aiml",
      date: "Jan 2026",
      summary: "Deep learning AI model identifying 3 brain tumor types from MRI scans with >89% validation accuracy, paired with automated medication recommendations.",
      image: "/assets/avatar.jpg",
      description: "Developed a comprehensive computer vision pipeline using Python and Keras/TensorFlow to detect and classify 3 distinct types of brain tumors (Meningioma, Glioma, Pituitary) from high-resolution MRI images with over 89% validation accuracy. Built an automated post-diagnosis medication suggestion engine based on detected tumor classification. Containerized the model using Docker and exposed scalable REST API endpoints via Flask, tested via Postman.",
      techStack: ["Python", "Keras", "TensorFlow", "Flask API", "Docker", "Postman", "OpenCV", "Git"],
      links: {
        github: "https://github.com/chinmayi-vishwanath",
        demo: "#"
      }
    }
  ],
  skills: {
    wireless: [
      { name: "4G LTE & srsRAN", level: 95 },
      { name: "5G NR Fundamentals & 5G Advanced", level: 90 },
      { name: "6G Concepts & NTN Networks", level: 85 },
      { name: "RAN Architecture & OFDM", level: 90 },
      { name: "Modulation & Demodulation", level: 88 },
      { name: "Wireless Protocols & Computer Networks", level: 92 }
    ],
    aiml: [
      { name: "Python", level: 95 },
      { name: "TensorFlow & Keras", level: 90 },
      { name: "Computer Vision & Image Classification", level: 88 },
      { name: "Deep Learning & Neural Networks", level: 88 },
      { name: "Flask REST APIs", level: 90 }
    ],
    fullstack: [
      { name: "JavaScript (ES6+)", level: 85 },
      { name: "React.js", level: 82 },
      { name: "Express.js", level: 80 },
      { name: "TailwindCSS & HTML5/CSS3", level: 90 },
      { name: "PostgreSQL", level: 80 }
    ],
    tools: [
      { name: "Linux (Ubuntu)", level: 92 },
      { name: "Docker", level: 85 },
      { name: "Git & GitHub", level: 90 },
      { name: "Postman & API Testing", level: 90 },
      { name: "Figma & UI Design", level: 80 }
    ]
  },
  certifications: [
    {
      title: "Advanced Digital Design & Programming of Future Wireless Communication",
      issuer: "IIIT-Bangalore (IIIT-B)",
      date: "March 2026",
      details: "Comprehensive training in next-generation wireless communication architectures and digital design."
    },
    {
      title: "Infosys Springboard Certifications",
      issuer: "Infosys Springboard",
      date: "2025 - 2026",
      details: "Professional certifications in software engineering principles, web stack, and AI fundamentals."
    },
    {
      title: "EPOCH '26 Grand National Hackathon",
      issuer: "National Hackathon Committee",
      date: "2026",
      details: "Participation Certificate for designing rapid tech prototypes under high-pressure national hackathon."
    }
  ]
};

// API Endpoints
app.get('/api/profile', (req, res) => {
  res.json({ success: true, data: portfolioData.profile });
});

app.get('/api/experience', (req, res) => {
  res.json({ success: true, experience: portfolioData.experience, education: portfolioData.education });
});

app.get('/api/projects', (req, res) => {
  res.json({ success: true, data: portfolioData.projects });
});

app.get('/api/skills', (req, res) => {
  res.json({ success: true, data: portfolioData.skills });
});

app.get('/api/certifications', (req, res) => {
  res.json({ success: true, data: portfolioData.certifications });
});

// Contact Form Endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: "Please fill in all required fields (Name, Email, Message)."
    });
  }

  const newMessage = {
    id: Date.now(),
    name,
    email,
    subject: subject || "Portfolio General Inquiry",
    message,
    timestamp: new Date().toISOString()
  };

  contactMessages.push(newMessage);
  console.log(`[Contact Form Received] From ${name} (${email}): ${subject}`);

  return res.json({
    success: true,
    message: `Thank you, ${name}! Your message has been received successfully. Chinmayi will respond to ${email} soon.`,
    receivedId: newMessage.id
  });
});

// Resume Download Endpoint
app.get('/api/download-resume', (req, res) => {
  const resumeText = `===================================================================
                        CHINMAYI V V
   Bengaluru, KA | P: +91 7676174764 | Email: chinmayivishwanathgowda@gmail.com
   LinkedIn: https://www.linkedin.com/in/chinmayi-v-gowda/
   GitHub: https://github.com/chinmayi-vishwanath
===================================================================

OBJECTIVE
Motivated AI/ML student with research experience in 5G/6G technologies 
through a 6-month internship at IIIT-Bangalore, seeking an opportunity to apply 
my analytical, programming, and problem-solving skills in real-world projects.

EDUCATION
MS Engineering College - Bengaluru, KA
Bachelor of Engineering (B.E.) in Artificial Intelligence and Machine Learning
December 2022 - 2026 | CGPA: 9.06 / 10

Brilliant PU College - Hassan, KA
Pre-University Board (PCMB Science)
2020 - 2022 | Percentage: 91.3%

EXPERIENCE
PROJECT INTERN | International Institute of Information Technology Bangalore (IIIT-B)
Bengaluru, KA | Jan 2026 - July 2026
- Contributed to research projects related to 5G Advanced and emerging 6G technologies.
- Studied 5G NR architecture, RAN, NTN (Non-Terrestrial Networks), and wireless communication systems.
- Performed technical analysis of communication protocols, OFDM, modulation techniques, and spectrum utilization.
- Assisted in technical documentation, presentations, and research activities.

PROJECTS
1. PRIVATE 4G LTE NETWORK DEPLOYMENT USING SRSRAN (May 2026)
   - Deployed and configured a private 4G LTE network using srsRAN on Ubuntu Linux.
   - Integrated IP camera streaming over the LTE network for real-time video transmission.
   - Configured LTE components including EPC, eNodeB, and User Equipment.
   - Performed network troubleshooting and performance analysis.

2. BRAIN MRI TUMOR DETECTION & MEDICATION RECOMMENDATION SYSTEM (Jan 2026)
   - Built AI model using Python & Keras/TensorFlow to detect 3 types of brain tumors (>89% accuracy).
   - Implemented a custom medication suggestion system based on tumor type.
   - Deployed model within a Flask API, tested via Postman, and Dockerized for scalability.

TECHNICAL SKILLS
- Wireless & Telecom: 4G LTE, 5G NR, 5G Advanced, 6G Concepts, OFDM, RAN Architecture, NTN, srsRAN
- AI/ML & Languages: Python, TensorFlow, Keras, Computer Vision, C, Embedded C, JavaScript (ES6+), HTML, CSS
- Web & Backend: React.js, Express.js, Flask API, TailwindCSS, PostgreSQL
- Tools & OS: Linux (Ubuntu), Docker, Git, GitHub, Postman, Figma, Visual Studio

CERTIFICATIONS
- Advanced Digital Design and Programming of Future Wireless Communication (IIIT-Bangalore)
- Infosys Springboard Certifications
- EPOCH '26 Grand National Hackathon Participation Certificate
===================================================================`;

  res.setHeader('Content-Type', 'text/plain');
  res.setHeader('Content-Disposition', 'attachment; filename="Chinmayi_VV_Resume.txt"');
  res.send(resumeText);
});

// Fallback Route to serve SPA index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` Chinmayi V V Portfolio Server running on port ${PORT}`);
  console.log(` Local URL: http://localhost:${PORT}`);
  console.log(`=======================================================`);
});
