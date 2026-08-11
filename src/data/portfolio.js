export const portfolioData = {
  personalInfo: {
    name: "G. DHANESH",
    title: "EMBEDDED SYSTEMS · IoT · SENSOR TECHNOLOGY",
    mainStatement: "Building practical systems that sense, process and respond.",
    bio: "Electronics and Communication Engineering student exploring embedded systems, IoT, sensor interfacing and full-stack development.",
    email: "dhanesh.g2024lece@sece.ac.in",
    phone: "+91 7539922138",
    statusText: "● AVAILABLE FOR OPPORTUNITIES",
    socialLinks: {
      linkedin: "http://www.linkedin.com/in/dhanesh-g-867b122b2",
      github: "YOUR_GITHUB_URL",
      skillrack: "YOUR_SKILLRACK_URL"
    }
  },
  focusAreas: [
    {
      num: "01",
      title: "EMBEDDED SYSTEMS",
      bullets: [
        "Microcontrollers",
        "Firmware",
        "Sensor interfacing",
        "Real-time systems"
      ]
    },
    {
      num: "02",
      title: "IoT",
      bullets: [
        "Connected devices",
        "Monitoring",
        "Data acquisition",
        "Remote systems"
      ]
    },
    {
      num: "03",
      title: "SENSORS",
      bullets: [
        "Signal acquisition",
        "Optical sensing",
        "Calibration",
        "Measurement"
      ]
    },
    {
      num: "04",
      title: "SOFTWARE",
      bullets: [
        "React",
        "Node.js",
        "MongoDB",
        "REST APIs"
      ]
    }
  ],
  education: [
    {
      id: "sslc",
      period: "2020 — 2021",
      degree: "SSLC",
      institution: "Shri Swamy Matriculation Hr. Sec. School",
      grade: "72%",
      highlighted: false
    },
    {
      id: "diploma",
      period: "2021 — 2024",
      degree: "Diploma",
      institution: "Institute Of Chemical Technology",
      grade: "81%",
      highlighted: false
    },
    {
      id: "be",
      period: "2024 — 2028",
      degree: "B.E. Electronics & Communication Engineering",
      institution: "Sri Eshwar College of Engineering",
      grade: "CGPA 7.4 (Upto 4th Sem)",
      highlighted: true
    }
  ],
  featuredProject: {
    title: "Development of Sensor for Detection of Microplastics",
    description: "Developed a prototype for detecting microplastics in water using laser scattering and photodiode-based sensing techniques. Implemented signal acquisition and processing with an ESP32 microcontroller, enabling real-time monitoring and data analysis. Designed the system as a portable and cost-effective alternative to conventional laboratory methods. Integrated optical sensing components, embedded hardware, and firmware to achieve reliable particle detection. Conducted system testing, calibration, and performance evaluation to improve detection accuracy and consistency. The project demonstrates expertise in IoT, embedded systems, sensor interfacing, and environmental monitoring while addressing the growing challenge of water pollution.",
    specs: {
      type: "Embedded / Environmental Monitoring",
      controller: "ESP32",
      sensing: "Laser + Photodiode",
      application: "Microplastic Detection"
    },
    highlights: [
      "ESP32",
      "LASER SCATTERING",
      "PHOTODIODE",
      "SIGNAL ACQUISITION",
      "SIGNAL PROCESSING",
      "EMBEDDED",
      "IoT"
    ],
    sections: {
      problem: "Detecting microplastics in water bodies usually requires expensive, bulky laboratory equipment (like Raman spectrometers or scanning electron microscopes), making real-time, on-site environmental monitoring and early detection highly inaccessible.",
      approach: "Built a portable, low-cost optical sensor prototype. A laser diode directs light through the water sample, and scattered light intensity is measured by a photodiode sensor at a specific angle. The ESP32 handles high-precision analog-to-digital signal conversion, filters out noise, and runs calibration firmware to detect particulate presence.",
      technology: "ESP32, Laser Scattering Optics, Photodiode Sensing, Operational Amplifiers (Signal Conditioning), Embedded C++, IoT Data Telemetry.",
      result: "Successfully created a functional laboratory prototype capable of converting optical scattering variations into readable digital telemetry, enabling real-time classification and monitoring of suspended particulates."
    },
    links: {
      project: "#", // Placeholder
      github: "YOUR_GITHUB_URL"
    },
    pipeline: [
      "WATER SAMPLE",
      "LASER SCATTERING",
      "PHOTODIODE",
      "SIGNAL ACQUISITION",
      "ESP32",
      "SIGNAL PROCESSING",
      "REAL-TIME MONITORING"
    ]
  },
  experience: {
    title: "FULL STACK MERN DEVELOPMENT INTERNSHIP",
    badges: ["MONGODB", "EXPRESS.JS", "REACT.JS", "NODE.JS"],
    description: "Completed a Full Stack MERN Development Internship, gaining practical experience in building responsive and scalable web applications using the MERN stack (MongoDB, Express.js, React.js, and Node.js). Developed dynamic front-end interfaces with React.js and implemented RESTful APIs using Node.js and Express.js for seamless client-server communication. Worked with MongoDB for database design, CRUD operations, and data management while following modern web development practices. Collaborated on real-world projects, integrated authentication and API services, and enhanced application performance through debugging, testing, and code optimization. Strengthened skills in full-stack development, version control using Git/GitHub, and deploying web applications.",
    additionalAreas: [
      "REST APIs",
      "CRUD",
      "Authentication",
      "API Integration",
      "Git / GitHub",
      "Debugging",
      "Testing"
    ]
  },
  skills: {
    programming: [
      { name: "C", note: "" },
      { name: "Python", note: "Beginner" }
    ],
    web: [
      { name: "HTML", note: "" },
      { name: "CSS", note: "" }
    ],
    tools: [
      { name: "MATLAB", note: "" },
      { name: "Multisim", note: "" },
      { name: "Git", note: "" },
      { name: "GitHub", note: "" }
    ],
    ide: [
      { name: "VS Code", note: "" },
      { name: "CodeBlocks", note: "" }
    ]
  },
  codingProfile: {
    solvedCount: "250+",
    label: "PROBLEMS SOLVED",
    platform: "SkillRack",
    url: "YOUR_SKILLRACK_URL"
  },
  certifications: [
    {
      title: "Full Stack in MERN Development",
      year: "2026"
    }
  ]
};
