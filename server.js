import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import session from "express-session";

const app = express();

// Get __dirname in ESM (ES Modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware to parse URL-encoded data and JSON data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set up express-session
app.use(session({
  secret: 'your_secret_key', // Change to a secure key
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false } // set secure: true for HTTPS, false for HTTP
}));

// Middleware to serve static files
app.use(express.static(path.join(__dirname, "public")));

// Set EJS as the view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Route to render the loader
app.get("/", (req, res) => {
  res.render("loader");
});

// Define the home route
// Route for Home
app.get("/home", (req, res) => {
  const showLoader = true;
  const visibleProjects = 10; // Define visibleProjects

  const achievements = [
    {
      image: "https://godwins.in/img/logocolor.png",
      title: "Programming With Python",
      description:
        "Completed a professional course in Python programming, mastering core concepts and advanced techniques for software development.",
      buttons: [
        { text: "Certification", link: "/CAN_29421835_3941579.pdf" },
        { text: "Award Certificate", link: "/Programming with Python Training - Certificate of Completion.pdf" },
      ],
    },
    {
      image: "https://tse4.mm.bing.net/th?id=OIP.jkoABzk2BnQGR6G3jh1VmgAAAA&pid=Api&P=0&h=180",
      title: "Aspire AWS Internship",
      description: "Completed an internship with Aspire For Her and AWS, focusing on empowering women through innovative cloud solutions.",
      buttons: [{ text: "Certification", link: "/certificate.pdf" }],
    },
    {
      image: "https://tse3.mm.bing.net/th?id=OIP.fmkiygkWKCub1SL0SJPvQQHaEA&pid=Api&P=0&h=180",
      title: "NxtWave Programming Certification",
      description: "Successfully completed the NxtWave training program, mastering core programming concepts and practical application in real-world projects.",
      buttons: [
        { text: "Certification", link: "/Shaikh Ab Raheman Ab Rahim  nxtwave .pdf" },
        { text: "Award", link: "/Shaikh Ab Raheman Ab Rahim award .pdf" },
      ],
    },
  ];

  const workExperiences = [
    {
      image: "https://yt3.googleusercontent.com/FJI5Lzbf2dMd32xOqhoKpJArJooZhoX6v2qOcFO-wjSZUvs3H9xqq2gK4DQ47X0KnYgf7X2rpdU=s900-c-k-c0x00ffffff-no-rj",
      title: "Software Engineer",
      company: "Google",
      duration: "Jan 2022 - Present",
      description: "Developed scalable web applications and optimized backend performance.",
      links: [{ text: "Learn More", url: "https://google.com" }],
    },
    {
      image: "https://banner2.cleanpng.com/20180406/ecq/kisspng-logo-microsoft-microsoft-5ac813610edfa8.8326511615230616010609.jpg",
      title: "Data Scientist",
      company: "Microsoft",
      duration: "Jan 2021 - Dec 2021",
      description: "Worked on machine learning algorithms to improve product recommendations.",
      links: [{ text: "Learn More", url: "https://microsoft.com" }],
    },
  ];

  const openSourceProjects = [
      {
    title: "BookNoteHub",
    description: "A web app to track and manage non-fiction books with notes, ratings, and reading history using PostgreSQL database.",
    techStack: ["EJS", "TailwindCSS", "JavaScript", "Node.js", "Express.js", "PostgreSQL"],
    image: "bookmanagement.png",
    link: "https://github.com/Arsk86shaikh/BookNoteHub"
  },
  {
    title: "DeCodeX",
    description: "A modern coding platform built with React and AI APIs, providing real-time solutions with a smooth developer experience.",
    techStack: ["React.js", "Node.js", "Express.js", "TailwindCSS", "OpenRouter AI API"],
    image: "Decodex.png",
    link: "https://github.com/Saadsyed07/DeCodeX"
  },
   {
    title: "AI Voice Agent",
    description: "An AI-powered voice agent using Murf AI API with Python for backend data handling, integrated with Pandas libraries and a frontend built using HTML, CSS, and JavaScript.",
    techStack: ["Python", "Pandas", "HTML5", "CSS3", "JavaScript", "Murf AI API"],
    image: "aiagent.png",
    link: "https://github.com/Arsk86shaikh/Ai-Voice-Agent"
  },
  ];
  const nextJsIcon = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="24" height="24">
    <path d="M64 0C28.7 0 0 28.7 0 64s28.7 64 64 64c11.2 0 21.7-2.9 30.8-7.9L48.4 55.3v36.6h-6.8V41.8h6.8l50.5 75.8C116.4 106.2 128 86.5 128 64c0-35.3-28.7-64-64-64zm22.1 84.6l-7.5-11.3V41.8h7.5v42.8z"/>
  </svg>
  `;
  
  res.render("home", {
    showLoader,
    visibleProjects, // Add visibleProjects here
    heading: "What I do?",
    subtitle: "CRAZY FULL STACK DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
    skills: [
      { name: "HTML5", icon: "fab fa-html5" },
      { name: "CSS3", icon: "fab fa-css3-alt" },
      { name: "JavaScript", icon: "fab fa-js" },
      { name: "EJS", icon: "fas fa-file-code" },
      { name: "Tailwind CSS", icon: "fas fa-wind" }, // Tailwind CSS
      { name: "ReactJS", icon: "fab fa-react" },
      { name: "NodeJS", icon: "fab fa-node" },
      { name: "ExpressJS", icon: "fas fa-server" },
      { name: "npm", icon: "fab fa-npm" },
      { name: "PostgreSQL", icon: "fas fa-database" },
      { name: "Python", icon: "fab fa-python" },
      { name: "C++", icon: "fas fa-code" },
      { name: "Vercel", icon: "fas fa-cloud" },
      
    ],
    highlights: [
      "Building responsive and dynamic user interfaces with modern web technologies",
      "Creating scalable and high-performance full-stack applications with React and Node.js",
      "Optimizing web performance with Progressive Web Apps (PWA) and Single Page Applications (SPA)",
      "Seamless integration of real-time features and third-party APIs for enhanced user experience",
    ],
    achievements,
    workExperiences,
    openSourceProjects,
  });
});
//  tempary dami//
app.get('/projects', (req, res) => {
const openSourceProjects = [
  {
    title: "BookNoteHub",
    description: "A web app to track and manage non-fiction books with notes, ratings, and reading history using PostgreSQL database.",
    techStack: ["EJS", "TailwindCSS", "JavaScript", "Node.js", "Express.js", "PostgreSQL"],
    image: "bookmanagement.png",
    link: "https://github.com/Arsk86shaikh/BookNoteHub"
  },
  {
    title: "DeCodeX",
    description: "A modern coding platform built with React and AI APIs, providing real-time solutions with a smooth developer experience.",
    techStack: ["React.js", "Node.js", "Express.js", "TailwindCSS", "OpenRouter AI API"],
     image: "Decodex.png",
    link: "https://github.com/Saadsyed07/DeCodeX"
  },
   {
    title: "AI Voice Agent",
    description: "An AI-powered voice agent using Murf AI API with Python for backend data handling, integrated with Pandas libraries and a frontend built using HTML, CSS, and JavaScript.",
    techStack: ["Python", "Pandas", "HTML5", "CSS3", "JavaScript", "Murf AI API"],
    image: "aiagent.png",
    link: "https://github.com/Arsk86shaikh/Ai-Voice-Agent"
  },
  {
    title: "Blog Platform",
    description: "A blogging web application for creating, editing, and managing blog posts with dynamic rendering using EJS templates.",
    techStack: ["EJS", "JavaScript", "Node.js", "Express.js"],
    image: "bloggram.png",
    link: "https://github.com/Arsk86shaikh/blog"
  },
  {
    title: "Fanta Product Sale Website",
    description: "An interactive e-commerce style website for Fanta product showcase with dynamic data loading using JSON.",
    techStack: ["HTML5", "CSS3", "JavaScript (ES6)", "JSON"],
    image: "fanta.png",
    link: "https://fanta-product-sale-website.vercel.app/"
  },
];


  res.render('project', { openSourceProjects });
});




// app.get("/home", (req, res) => {
//   // Check if session flag exists; if not, set it to false (to show loader)
//   req.session.isPageLoaded = req.session.isPageLoaded || false;
//   const showLoader = !req.session.isPageLoaded;

//   // Update session flag to indicate the page has been loaded
//   req.session.isPageLoaded = true;

//   // Render the home page with all the required variables
//   res.render("home", {
//     showLoader, // Pass the loader visibility flag to the EJS template
//     heading: "What I do?",
//     subtitle: "CRAZY FULL STACK DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
//     skills: [
//       { name: "HTML5", icon: "fab fa-html5" },
//       { name: "CSS3", icon: "fab fa-css3-alt" },
//       { name: "JavaScript", icon: "fab fa-js" },
//       { name: "ReactJS", icon: "fab fa-react" },
//       { name: "NodeJS", icon: "fab fa-node" },
//       { name: "ExpressJS", icon: "fas fa-server" }, // Express.js
//       { name: "npm", icon: "fab fa-npm" }, // npm
//       { name: "PostgreSQL", icon: "fas fa-database" }, // PostgreSQL
//       { name: "Python", icon: "fab fa-python" }, // Python
//       { name: "C++", icon: "fas fa-code" }, // C++
//       { name: "Vercel", icon: "fas fa-cloud" }, // Vercel
//       { name: "EJS", icon: "fas fa-file-code" }, // EJS
     
//     ],
//     highlights: [
//       "Building responsive and dynamic user interfaces with modern web technologies",
//       "Creating scalable and high-performance full-stack applications with React and Node.js",
//       "Optimizing web performance with Progressive Web Apps (PWA) and Single Page Applications (SPA)",
//       "Seamless integration of real-time features and third-party APIs for enhanced user experience",
//     ],
    
//   });
// });



// Fallback route for undefined paths (404 handling)
app.use((req, res) => {
  res.status(404).send("Page not found");
});

// Generic error handling middleware
app.use((err, req, res, next) => {
  console.error("An error occurred:", err.message);
  res.status(500).send("Internal Server Error");
});

// Server Configuration
const PORT = process.env.PORT || 3000; // Use environment variable or default to 3000
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
