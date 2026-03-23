export const navItems = [
    { to: "/", label: "Home", icon: "home" },
    { to: "/syllabus", label: "Syllabus", icon: "syllabus" },
    { to: "/resources", label: "Resources", icon: "resources" },
    { to: "/vault", label: "Vault", icon: "vault" },
    { to: "/field-map", label: "Fields", icon: "fields" },
    { to: "/quiz", label: "Quiz", icon: "quiz" },
    { to: "/roadmap", label: "Roadmap", icon: "roadmap" },
    { to: "/credit", label: "Credit", icon: "credit" }
];

export const semesterData = [
    {
        semester: "Sem 1-2",
        title: "First Year Foundations",
        focus: "Programming, math, communication, and basic computing confidence.",
        subjects: [
            "Programming basics in C or Python",
            "Engineering mathematics and communication",
            "Physics, electronics, and general computing fundamentals"
        ]
    },
    {
        semester: "Sem 3",
        title: "Core Logic Begins",
        focus: "This is where B.Tech CSE students build their real coding base.",
        subjects: [
            "Digital Electronics",
            "Data Structures & Algorithms",
            "Object Oriented Programming",
            "Mathematics III and core labs"
        ]
    },
    {
        semester: "Sem 4",
        title: "Systems and Algorithm Thinking",
        focus: "High-value semester for theory, labs, and placement-style understanding.",
        subjects: [
            "Discrete Mathematics",
            "Computer Organization & Architecture",
            "Operating Systems",
            "Design & Analysis of Algorithms"
        ]
    },
    {
        semester: "Sem 5",
        title: "Database and Network Depth",
        focus: "Core interview and university exam subjects get heavier here.",
        subjects: [
            "Database Management System",
            "Formal Languages and Automata Theory",
            "Software Engineering",
            "Computer Networks and electives"
        ]
    },
    {
        semester: "Sem 6",
        title: "Advanced Core + Project Work",
        focus: "This phase connects academics with electives, AI, and projects.",
        subjects: [
            "Compiler Design",
            "Artificial Intelligence",
            "Open Elective and Project-I",
            "Electives like cloud, data mining, security, or data science"
        ]
    },
    {
        semester: "Sem 7",
        title: "Machine Learning + Specialization",
        focus: "Students move toward project ownership, ML, and higher electives.",
        subjects: [
            "Machine Learning",
            "Project-II",
            "Elective V and VI",
            "Open electives and advanced labs"
        ]
    },
    {
        semester: "Sem 8",
        title: "Training and Final Industry Push",
        focus: "Capstone delivery, training, and advanced applied topics dominate here.",
        subjects: [
            "Semester Training",
            "Social Network Analysis",
            "Cyber Attacks",
            "Deep Learning and Project-III"
        ]
    }
];

export const resourceData = [
    {
        title: "C Programming Fundamentals",
        semester: "Sem 1-2",
        track: "foundation",
        category: "Coding base",
        description: "Best for syntax, logic building, functions, arrays, and exam-first programming preparation.",
        focus: ["Syntax", "Pointers", "Functions"],
        links: [
            { label: "Notes", url: "https://www.programiz.com/c-programming" },
            { label: "Videos", url: "https://www.youtube.com/results?search_query=CodeWithHarry+C+language+playlist" },
            { label: "Practice", url: "https://www.hackerrank.com/domains/c" },
            { label: "Syllabus", url: "https://mohali.ptu.ac.in/syllabus" }
        ]
    },
    {
        title: "Python for Problem Solving",
        semester: "Sem 1-2",
        track: "foundation",
        category: "Coding base",
        description: "Useful for labs, scripting, basic problem solving, and a fast entry into later AI or data work.",
        focus: ["Loops", "Functions", "Problem solving"],
        links: [
            { label: "Notes", url: "https://www.programiz.com/python-programming" },
            { label: "Videos", url: "https://www.youtube.com/results?search_query=CodeWithHarry+Python+playlist" },
            { label: "Practice", url: "https://www.hackerrank.com/domains/python" },
            { label: "Quiz", url: "/quiz" }
        ]
    },
    {
        title: "Digital Electronics",
        semester: "Sem 3",
        track: "foundation",
        category: "Core theory",
        description: "A must for number systems, logic gates, Boolean algebra, combinational circuits, and quick exam scoring.",
        focus: ["Number systems", "Logic gates", "K-maps"],
        links: [
            { label: "Notes", url: "https://www.geeksforgeeks.org/digital-logic/digital-electronics-logic-design-tutorials/" },
            { label: "Videos", url: "https://www.youtube.com/results?search_query=Neso+Academy+digital+electronics+playlist" },
            { label: "Labs", url: "https://vlab.co.in/" },
            { label: "Syllabus", url: "https://mohali.ptu.ac.in/Uploads/132695027676961184.pdf" }
        ]
    },
    {
        title: "Data Structures & Algorithms",
        semester: "Sem 3",
        track: "core",
        category: "Placement + exams",
        description: "This is the most important long-term subject for placements, coding rounds, and future CS confidence.",
        focus: ["Arrays", "Trees", "Complexity"],
        links: [
            { label: "Notes", url: "https://www.programiz.com/dsa" },
            { label: "Videos", url: "https://www.youtube.com/results?search_query=Love+Babbar+DSA+playlist" },
            { label: "Practice", url: "https://leetcode.com/problemset/" },
            { label: "More Practice", url: "https://www.hackerrank.com/domains/algorithms" }
        ]
    },
    {
        title: "Object Oriented Programming in C++",
        semester: "Sem 3",
        track: "core",
        category: "Programming design",
        description: "Essential for class design, inheritance, polymorphism, and almost every major software interview discussion.",
        focus: ["Classes", "Inheritance", "Polymorphism"],
        links: [
            { label: "Notes", url: "https://www.programiz.com/cpp-programming" },
            { label: "Videos", url: "https://www.youtube.com/results?search_query=Saurabh+Shukla+OOP+in+C%2B%2B+playlist" },
            { label: "Examples", url: "https://www.programiz.com/cpp-programming/examples" },
            { label: "Quiz", url: "/quiz" }
        ]
    },
    {
        title: "Discrete Mathematics",
        semester: "Sem 4",
        track: "core",
        category: "Math for CS",
        description: "A high-value theory subject for logic, sets, relations, graphs, counting, and reasoning-heavy questions.",
        focus: ["Logic", "Relations", "Graph theory"],
        links: [
            { label: "Notes", url: "https://www.geeksforgeeks.org/maths/last-minute-notes-discrete-mathematics/" },
            { label: "Videos", url: "https://www.youtube.com/results?search_query=discrete+mathematics+playlist+computer+science" },
            { label: "Quiz", url: "/quiz" },
            { label: "Syllabus", url: "https://mohali.ptu.ac.in/Uploads/132695027676961184.pdf" }
        ]
    },
    {
        title: "Computer Organization & Architecture",
        semester: "Sem 4",
        track: "systems",
        category: "Systems base",
        description: "Important for memory hierarchy, CPU design, addressing, and understanding what the machine is really doing.",
        focus: ["Memory", "CPU", "Instruction flow"],
        links: [
            { label: "Notes", url: "https://www.geeksforgeeks.org/digital-electronics-and-computer-organisation/" },
            { label: "Videos", url: "https://www.youtube.com/results?search_query=computer+organization+and+architecture+playlist" },
            { label: "Labs", url: "https://vlab.co.in/" },
            { label: "Quiz", url: "/quiz" }
        ]
    },
    {
        title: "Operating Systems",
        semester: "Sem 4",
        track: "systems",
        category: "Core systems",
        description: "Critical for process management, scheduling, concurrency, memory handling, and interview theory rounds.",
        focus: ["Processes", "Scheduling", "Memory"],
        links: [
            { label: "Notes", url: "https://www.tutorialspoint.com/operating_system/index.htm" },
            { label: "Videos", url: "https://www.youtube.com/results?search_query=Gate+Smashers+Operating+System+playlist" },
            { label: "Quiz", url: "/quiz" },
            { label: "NPTEL", url: "https://nptel.ac.in/" }
        ]
    },
    {
        title: "Design & Analysis of Algorithms",
        semester: "Sem 4",
        track: "core",
        category: "Algorithm strategy",
        description: "Builds formal problem-solving with recurrence, divide-and-conquer, greedy, dynamic programming, and graph methods.",
        focus: ["Greedy", "DP", "Recurrence"],
        links: [
            { label: "Notes", url: "https://www.geeksforgeeks.org/dsa/design-and-analysis-of-algorithm-tutorial/" },
            { label: "Videos", url: "https://www.youtube.com/results?search_query=Abdul+Bari+Design+and+Analysis+of+Algorithms+playlist" },
            { label: "Practice", url: "https://leetcode.com/problemset/" },
            { label: "Quiz", url: "/quiz" }
        ]
    },
    {
        title: "Database Management System",
        semester: "Sem 5",
        track: "core",
        category: "Placement + theory",
        description: "Strong DBMS understanding helps in both written exams and interview rounds around SQL, normalization, and transactions.",
        focus: ["SQL", "Normalization", "Transactions"],
        links: [
            { label: "Notes", url: "https://www.tutorialspoint.com/dbms/index.htm" },
            { label: "Videos", url: "https://www.youtube.com/results?search_query=Gate+Smashers+DBMS+playlist" },
            { label: "SQL Practice", url: "https://www.hackerrank.com/domains/sql" },
            { label: "Extra Practice", url: "https://sqlbolt.com/" }
        ]
    },
    {
        title: "Computer Networks",
        semester: "Sem 5",
        track: "systems",
        category: "Core systems",
        description: "Focus here for OSI, TCP/IP, routing, flow control, and the networking concepts asked everywhere from labs to interviews.",
        focus: ["OSI", "TCP/IP", "Routing"],
        links: [
            { label: "Notes", url: "https://www.geeksforgeeks.org/computer-networks/computer-network-tutorials/" },
            { label: "Videos", url: "https://www.youtube.com/results?search_query=Neso+Academy+computer+networks+playlist" },
            { label: "Labs", url: "https://vlab.co.in/" },
            { label: "Quiz", url: "/quiz" }
        ]
    },
    {
        title: "Compiler Design",
        semester: "Sem 6",
        track: "systems",
        category: "Advanced core",
        description: "Useful for lexical analysis, parsing, syntax trees, intermediate code, and system-level understanding.",
        focus: ["Tokens", "Parsing", "Code generation"],
        links: [
            { label: "Notes", url: "https://www.geeksforgeeks.org/compiler-design/compiler-design-tutorials/" },
            { label: "Videos", url: "https://www.youtube.com/results?search_query=compiler+design+playlist+computer+science" },
            { label: "Quiz", url: "/quiz" },
            { label: "NPTEL", url: "https://nptel.ac.in/" }
        ]
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        semester: "Sem 6-8",
        track: "ai",
        category: "Future-ready",
        description: "A strong next step after Python, maths, and problem solving if you want AI, analytics, or modern software roles.",
        focus: ["ML basics", "Labeled data", "Model thinking"],
        links: [
            { label: "ML Crash Course", url: "https://developers.google.com/machine-learning/crash-course" },
            { label: "Kaggle Learn", url: "https://www.kaggle.com/learn" },
            { label: "Videos", url: "https://www.youtube.com/results?search_query=Krish+Naik+machine+learning+playlist" },
            { label: "NPTEL", url: "https://nptel.ac.in/" }
        ]
    },
    {
        title: "Web Development Launchpad",
        semester: "Any semester",
        track: "career",
        category: "Project building",
        description: "Ideal for internships and project portfolios. Use it to convert classroom learning into things people can actually use.",
        focus: ["HTML/CSS", "JavaScript", "Projects"],
        links: [
            { label: "MDN Learn", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development" },
            { label: "GitHub Skills", url: "https://skills.github.com/" },
            { label: "Videos", url: "https://www.youtube.com/results?search_query=Apna+College+web+development+playlist" },
            { label: "Quiz", url: "/quiz" }
        ]
    },
    {
        title: "Cloud & DevOps Starter Pack",
        semester: "Any semester",
        track: "career",
        category: "Career edge",
        description: "For students who want deployment, Linux workflows, containers, and production-style application delivery skills.",
        focus: ["Docker", "Git", "Deployment"],
        links: [
            { label: "Docker Get Started", url: "https://docs.docker.com/get-started/" },
            { label: "GitHub Skills", url: "https://skills.github.com/" },
            { label: "Videos", url: "https://www.youtube.com/results?search_query=DevOps+full+course+free" },
            { label: "NPTEL", url: "https://nptel.ac.in/" }
        ]
    },
    {
        title: "Cyber Security & Network Security",
        semester: "Sem 6+",
        track: "career",
        category: "Security track",
        description: "A solid direction if you enjoy networks, systems, security concepts, and real-world attack-defense thinking.",
        focus: ["OWASP", "Threats", "Secure systems"],
        links: [
            { label: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
            { label: "Videos", url: "https://www.youtube.com/results?search_query=network+security+and+cryptography+playlist" },
            { label: "Virtual Labs", url: "https://vlab.co.in/" },
            { label: "Syllabus", url: "https://mohali.ptu.ac.in/Uploads/132695027676961184.pdf" }
        ]
    }
];

export const fieldData = [
    {
        title: "Software Engineering",
        tag: "Build real products",
        description: "This track turns OOP, DBMS, networks, and software engineering into portfolio-ready applications and internship value.",
        bullets: [
            "Best base subjects: OOP, DBMS, CN, software engineering",
            "Typical roles: SDE intern, backend engineer, full-stack intern",
            "Ideal projects: college ERP clone, timetable app, notes portal"
        ],
        links: [
            { label: "MDN Learn", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development" },
            { label: "GitHub Skills", url: "https://skills.github.com/" }
        ]
    },
    {
        title: "Data Science & AI",
        tag: "Data + models",
        description: "A strong option for students who like Python, logic, statistics, and extracting patterns from data.",
        bullets: [
            "Best base subjects: Python, maths, DBMS, machine learning",
            "Typical roles: ML intern, data analyst, AI project trainee",
            "Ideal projects: result predictor, placement dashboard, sentiment tool"
        ],
        links: [
            { label: "ML Crash Course", url: "https://developers.google.com/machine-learning/crash-course" },
            { label: "Kaggle Learn", url: "https://www.kaggle.com/learn" }
        ]
    },
    {
        title: "Cyber Security",
        tag: "Protect systems",
        description: "Choose this if you enjoy networks, operating systems, attack patterns, and secure design thinking.",
        bullets: [
            "Best base subjects: CN, OS, cryptography, network security",
            "Typical roles: SOC analyst, security intern, security researcher",
            "Ideal projects: password audit tool, packet analyzer notes, secure login demo"
        ],
        links: [
            { label: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
            { label: "Virtual Labs", url: "https://vlab.co.in/" }
        ]
    },
    {
        title: "Cloud & DevOps",
        tag: "Ship software",
        description: "This field is about deploying software well, automating workflows, and thinking beyond just writing code.",
        bullets: [
            "Best base subjects: CN, OS, Git, Linux-style workflows",
            "Typical roles: DevOps intern, cloud support engineer, release engineer",
            "Ideal projects: Dockerized app, CI flow, deployment pipeline"
        ],
        links: [
            { label: "Docker", url: "https://docs.docker.com/get-started/" },
            { label: "GitHub Skills", url: "https://skills.github.com/" }
        ]
    },
    {
        title: "Core Systems & Research",
        tag: "Understand the machine",
        description: "A great path if you enjoy deeper CS ideas like architecture, compilers, operating systems, and algorithm design.",
        bullets: [
            "Best base subjects: COA, OS, compiler design, DAA",
            "Typical goals: research prep, systems engineering, GATE-style mastery",
            "Ideal projects: shell, parser demo, scheduler simulator"
        ],
        links: [
            { label: "NPTEL", url: "https://nptel.ac.in/" },
            { label: "Official Scheme", url: "https://mohali.ptu.ac.in/Uploads/132695027676961184.pdf" }
        ]
    },
    {
        title: "Web & Product Development",
        tag: "Fast portfolio route",
        description: "The fastest path to visible projects, hackathon work, and internship-ready demos for many students.",
        bullets: [
            "Best base subjects: HTML, CSS, JavaScript, DBMS, APIs",
            "Typical roles: frontend intern, full-stack trainee, product builder",
            "Ideal projects: attendance dashboard, club website, quiz portal"
        ],
        links: [
            { label: "MDN Learn", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development" },
            { label: "Video Route", url: "https://www.youtube.com/results?search_query=Apna+College+web+development+playlist" }
        ]
    }
];

export const quizBank = [
    {
        topic: "Data Structures",
        question: "Which data structure follows the FIFO principle?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        answer: 1,
        explanation: "A queue is First In, First Out, so the earliest inserted element leaves first."
    },
    {
        topic: "Object Oriented Programming",
        question: "Which OOP principle is best described as one interface with many implementations?",
        options: ["Encapsulation", "Inheritance", "Abstraction", "Polymorphism"],
        answer: 3,
        explanation: "Polymorphism lets the same interface or method name behave differently based on context."
    },
    {
        topic: "Operating Systems",
        question: "Which scheduling approach can lead to starvation if higher-priority jobs keep arriving?",
        options: ["Round Robin", "First Come First Serve", "Priority Scheduling", "Shortest Job First"],
        answer: 2,
        explanation: "Priority scheduling can starve lower-priority processes when high-priority work keeps entering the system."
    },
    {
        topic: "DBMS",
        question: "Which normal form removes partial dependency from a relation?",
        options: ["1NF", "2NF", "3NF", "BCNF"],
        answer: 1,
        explanation: "Second Normal Form removes partial dependency by ensuring non-key attributes depend on the full candidate key."
    },
    {
        topic: "Computer Networks",
        question: "Which OSI layer is responsible for end-to-end delivery and reliability?",
        options: ["Network layer", "Transport layer", "Session layer", "Data link layer"],
        answer: 1,
        explanation: "The transport layer handles process-to-process delivery and reliability through mechanisms like TCP."
    },
    {
        topic: "Computer Architecture",
        question: "Which memory is fastest among the following?",
        options: ["Hard disk", "RAM", "Cache", "Optical disk"],
        answer: 2,
        explanation: "Cache memory is much faster than main memory and secondary storage because it sits closer to the CPU."
    },
    {
        topic: "Digital Electronics",
        question: "An XOR gate outputs 1 when:",
        options: ["Both inputs are 0", "Both inputs are 1", "Inputs are different", "At least one input is 1"],
        answer: 2,
        explanation: "XOR is true only when the two inputs differ."
    },
    {
        topic: "Algorithms",
        question: "Which algorithmic technique is used by Merge Sort?",
        options: ["Greedy", "Backtracking", "Divide and Conquer", "Branch and Bound"],
        answer: 2,
        explanation: "Merge Sort breaks the array into smaller parts, sorts them, and merges them back together."
    },
    {
        topic: "Compiler Design",
        question: "What is the primary output of lexical analysis?",
        options: ["Parse tree", "Machine code", "Tokens", "Syntax graph"],
        answer: 2,
        explanation: "The lexical analyzer scans source code and converts character streams into tokens."
    },
    {
        topic: "Artificial Intelligence",
        question: "Supervised learning mainly relies on:",
        options: ["Labeled data", "Random guesses", "Unstructured hardware logs", "Only reinforcement rewards"],
        answer: 0,
        explanation: "Supervised learning trains models using labeled examples where the desired output is known."
    }
];

export const homePageCards = [
    {
        to: "/syllabus",
        topline: ["Official route", "Syllabus"],
        title: "Syllabus Page",
        description: "Open the official scheme links, semester cards, and planning view for the full degree."
    },
    {
        to: "/resources",
        topline: ["Free prep", "Resources"],
        title: "Resources Page",
        description: "Search and filter free notes, videos, practice links, and subject-wise prep routes."
    },
    {
        to: "/vault",
        topline: ["Always useful", "Vault"],
        title: "Vault Page",
        description: "Keep your evergreen platforms like NPTEL, SWAYAM, labs, and skills training in one place."
    },
    {
        to: "/field-map",
        topline: ["Career clarity", "Field Map"],
        title: "Field Map Page",
        description: "See how your subjects connect to software, AI, cyber security, cloud, and systems work."
    },
    {
        to: "/quiz",
        topline: ["Revision", "Quiz"],
        title: "Quiz Page",
        description: "Take the built-in mixed quiz without distraction and practice topic recall before exams."
    },
    {
        to: "/roadmap",
        topline: ["Study system", "Roadmap"],
        title: "Roadmap Page",
        description: "Follow the weekly exam-plus-placement workflow without mixing it into the content pages."
    },
    {
        to: "/credit",
        topline: ["Ownership", "Credit"],
        title: "Credit Page",
        description: "See the website ownership, supporting sources, and creator credit for Ritesh Jha clearly."
    }
];

export const syllabusLinks = [
    { label: "Open IKGPTU syllabus page", url: "https://mohali.ptu.ac.in/syllabus", primary: true },
    { label: "Open 3rd-8th semester CSE scheme PDF", url: "https://mohali.ptu.ac.in/Uploads/132695027676961184.pdf" },
    { label: "Open 2019-onward 3rd-8th semester scheme PDF", url: "https://mohali.ptu.ac.in/Uploads/132695027834793201.pdf" }
];

export const vaultItems = [
    {
        label: "Course archive",
        title: "NPTEL",
        description: "Free university-style courses for operating systems, DBMS, DAA, machine learning, and deeper core CS revision.",
        url: "https://nptel.ac.in/",
        linkLabel: "Open NPTEL"
    },
    {
        label: "Structured learning",
        title: "SWAYAM",
        description: "Government-backed free course portal for semester support, MOOCs, and concept-wise lecture journeys.",
        url: "https://swayam.gov.in/",
        linkLabel: "Open SWAYAM"
    },
    {
        label: "Lab support",
        title: "Virtual Labs",
        description: "Useful when you want guided experiments, demos, and practical reinforcement beyond class timing.",
        url: "https://vlab.co.in/",
        linkLabel: "Open Virtual Labs"
    },
    {
        label: "Programming notes",
        title: "Programiz",
        description: "Fast notes and examples for C, C++, Python, DSA, and beginner-friendly programming revision.",
        url: "https://www.programiz.com/",
        linkLabel: "Open Programiz"
    },
    {
        label: "Web platform",
        title: "MDN Learn",
        description: "The cleanest free route for HTML, CSS, JavaScript, browser APIs, and project-ready frontend basics.",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
        linkLabel: "Open MDN Learn"
    },
    {
        label: "Project skills",
        title: "GitHub Skills",
        description: "Hands-on lessons for Git, repositories, collaboration, and practical workflows that help in internships.",
        url: "https://skills.github.com/",
        linkLabel: "Open GitHub Skills"
    },
    {
        label: "AI practice",
        title: "Kaggle Learn",
        description: "Short free modules for Python, data cleaning, ML basics, and early AI project confidence.",
        url: "https://www.kaggle.com/learn",
        linkLabel: "Open Kaggle Learn"
    },
    {
        label: "Security awareness",
        title: "OWASP Top 10",
        description: "Essential reading for secure coding, web vulnerabilities, and cyber security orientation.",
        url: "https://owasp.org/www-project-top-ten/",
        linkLabel: "Open OWASP Top 10"
    }
];

export const roadmapSteps = [
    {
        number: "01",
        title: "Foundation Orbit",
        description: "In Sem 1 and Sem 2, build comfort with programming, mathematics, communication, and a repeatable weekly study habit."
    },
    {
        number: "02",
        title: "Core CS Orbit",
        description: "In Sem 3 and Sem 4, go deep into DSA, OOP, OS, COA, and discrete math because these subjects shape both exams and interviews."
    },
    {
        number: "03",
        title: "Depth and Projects",
        description: "In Sem 5 and Sem 6, strengthen DBMS, networks, compiler ideas, and start building projects that prove what you understand."
    },
    {
        number: "04",
        title: "Specialize and Launch",
        description: "In Sem 7 and Sem 8, choose one track, complete strong projects, revise core theory, and prepare for internships, placements, or higher study goals."
    }
];

export const creditSources = [
    {
        topline: ["Official syllabus", "Primary source"],
        title: "IKGPTU Mohali",
        description: "Official syllabus and CSE scheme references used for semester structure and planning links.",
        links: [
            { label: "Syllabus page", url: "https://mohali.ptu.ac.in/syllabus" },
            { label: "CSE scheme PDF", url: "https://mohali.ptu.ac.in/Uploads/132695027676961184.pdf" }
        ]
    },
    {
        topline: ["Public visuals", "Background media"],
        title: "NASA SVS",
        description: "Publicly accessible space visuals used for the portal atmosphere, including Earth-Moon flyby and galaxy footage.",
        links: [
            { label: "Moon to Earth", url: "https://svs.gsfc.nasa.gov/5039/" },
            { label: "Andromeda visuals", url: "https://svs.gsfc.nasa.gov/30990/" }
        ]
    },
    {
        topline: ["Free learning", "Core platforms"],
        title: "Open Study Resources",
        description: "Free lecture, notes, lab, and learning platforms used throughout the portal for B.Tech CSE preparation.",
        links: [
            { label: "NPTEL", url: "https://nptel.ac.in/" },
            { label: "SWAYAM", url: "https://swayam.gov.in/" },
            { label: "Virtual Labs", url: "https://vlab.co.in/" }
        ]
    },
    {
        topline: ["Skill routes", "Free references"],
        title: "Practice and Career Links",
        description: "Additional free references used for notes, project-building, web learning, AI practice, and security awareness.",
        links: [
            { label: "MDN Learn", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development" },
            { label: "GitHub Skills", url: "https://skills.github.com/" },
            { label: "ML Crash Course", url: "https://developers.google.com/machine-learning/crash-course" }
        ]
    }
];
