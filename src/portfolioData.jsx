import { FaCode, FaDesktop, FaChartBar, FaShieldAlt, FaBrain, FaRobot, FaLinkedin, FaGithub, FaEnvelope, FaWhatsapp } from 'react-icons/fa';

export const portfolioData = {
  hero: {
    title: "WELCOME TO MY UNIVERSE",
    name: "Rami",
    subtitle: "Programmer | Desktop Application Developer | Data Analyst | Cyber Security Enthusiast | AI Engineer",
    description: "I build elegant, high-performance software solutions. From intelligent AI tools and robust desktop applications to insightful data analytics and secure systems.",
    // For images in the public folder, use the absolute path starting with /
    // Example: if your image is in public/rami.png, use "/rami.png"
    profileImage: "/rami.png",
  },
  about: {
    title: "About",
    subtitle: "Passionate about building the future of software",
    paragraphs: [
      "I am a forward-thinking technologist specializing in building scalable software solutions, intelligent AI-powered tools, and robust data-driven systems. With a strong foundation in modern programming and a keen eye for cyber security, I design systems that are not only functional but also secure and future-proof.",
      "Whether it's crafting a sophisticated desktop application from the ground up or implementing complex AI models to solve real-world problems, my approach is always analytical, creative, and detail-oriented. I believe that elegant code and a premium user experience go hand-in-hand."
    ]
  },
  skills: {
    title: "My",
    highlight: "Expertise",
    subtitle: "A multi-disciplinary approach to solving complex problems",
    items: [
      { title: "Programming", icon: <FaCode size={40} />, desc: "Building scalable architectures using modern languages." },
      { title: "Desktop Apps", icon: <FaDesktop size={40} />, desc: "Developing cross-platform, high-performance desktop software." },
      { title: "Data Analytics", icon: <FaChartBar size={40} />, desc: "Transforming raw data into actionable insights and visualizations." },
      { title: "Cyber Security", icon: <FaShieldAlt size={40} />, desc: "Securing applications and infrastructures against vulnerabilities." },
      { title: "AI Engineering", icon: <FaBrain size={40} />, desc: "Designing and deploying intelligent models and neural networks." },
      { title: "AI Tools", icon: <FaRobot size={40} />, desc: "Creating automated AI solutions and generative AI applications." },
    ]
  },
  projects: {
    title: "Featured",
    highlight: "Projects",
    subtitle: "A selection of my best work across various domains",
    items: [
      {
        title: "restorant meniu",
        description: "meniu for restorant show main feauture is the food and the price ",
        image: "/new3.png", // Place your image in the public folder and update this path (e.g., "/project1.png")
        image: "/sarin.png",
        tags: ["html", "css", "javascript"],
        // github: "#",
        demo: "https://newdonerbox.vercel.app/",
        video: "#" // Add your video file to the public folder and update this path
      },
      {
        title: "cardboard factory management system",
        description: "a cardboard factory management system",
        image: "/new4.png",
        tags: ["python", "tkinter", "customtkinter", "mysql"],
        demo: "#",
        video: "/c"

      },
      {
        title: "Cosmos Transfer Mony management system",
        description: "a system used to manage the transfer of money between users,with 3d data visualization to show the flow of money and to prevent fraud , and transfare mony between company to customers , in adition to make online payments",
        image: "/new.png", // Update this path
        tags: ["postr sql", "c#", ".NetCore", "xaml", "WPF"],
        video: "/cosmos.mp4",
        demo: "#"
      },
      {
        title: "CosmosERP",
        description: "a erp system used to manage employees and store data of employees,and inventory and invoices for a company",
        image: "/new2.png",
        tags: ["python", " customtkinter", "sqlite"],
        video: "/cosmosERP.mp4",
        demo: "#"
      },
      {
        title: "NexussERP",
        description: "A ERP software used to manage the plane for factory to know when to start and when to finish the production of a product",
        image: "/web.png", // Update this path
        tags: ["TypeScript", "React", "Express.js", "MongoDB"],
        github: "#",
        demo: "#"
      },
      {
        title: "Cosmos Hotel web management system",
        description: "a web application used to manage hotel rooms and reservations",
        image: "/new1.png",
        tags: ["html", "css", "javascript", "react"],
        video: "/web1.mp4",
        demo: "#"
      },
      {
        title: "stiudent maangement system",
        description: "a web application used to manage the maangement of students",
        image: "/new5.png",
        tags: ["python", "customtkinter", "mysql"],
        video: "/student.mp4"
      },
      {
        title: "google case study",
        description: "a case study on google",
        image: "/new6.png",
        tags: ["R", "Data Analysis"],
        // video: "",
        demo: "https://www.kaggle.com/code/ramirkab/google-case-stuy-2/edit"
      }

    ]
  },
  contact: {
    title: "Get In",
    highlight: "Touch",
    subtitle: "Have a project in mind? Let's build something amazing together.",
    email: "contact@rami.dev",
    phone: "+9647512488197",
    socials: [
      { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/rami-rkab-7a55681a7/" },
      { icon: <FaGithub />, link: "https://github.com/Rami19994" }
    ]
  }
};
