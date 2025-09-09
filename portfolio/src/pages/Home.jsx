import React, { useState, useEffect, useRef } from "react";
import CountUp from 'react-countup';

const roles = [
  "Full Stack Developer",
  "React Enthusiast",
  "JavaScript Ninja",
  "Open Source Contributor",
  "Npm Build",
  "Python Manage.py Runserver",
  "Pip install Django"
];

const typingSpeed = 120;
const deletingSpeed = 300;
const delayBetweenRoles = 3000;

export default function PortfolioHome() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const containerRef = useRef(null);
  const [isSending, setIsSending] = useState(false);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const canvas = document.getElementById('code-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const commands = ["pip install django", "npm run dev", "git commit -m 'fix'", "SELECT * FROM users;", "console.log('Hello')", "npx create-react-app", "python manage.py runserver", "sudo apt-get update", "import React from 'react'", "<div>Hello World</div>", "const x = 10;", "docker-compose up","npm run build","Celery Beat","redis-server"];
    const colors = ["rgba(106, 137, 204, 0.7)", "rgba(130, 204, 221, 0.7)", "rgba(248, 194, 145, 0.7)", "rgba(184, 233, 148, 0.7)"];
    const numberOfCommands = 50;
    const minSpeed = 0.1, maxSpeed = 0.5, minFontSize = 12, maxFontSize = 16;
    let commandParticles = [];

    class CommandParticle {
      constructor() {
        this.text = commands[Math.floor(Math.random() * commands.length)];
        this.fontSize = Math.random() * (maxFontSize - minFontSize) + minFontSize;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        const speed = Math.random() * (maxSpeed - minSpeed) + minSpeed;
        const angle = Math.random() * 2 * Math.PI;
        this.dx = Math.cos(angle) * speed;
        this.dy = Math.sin(angle) * speed;
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }
      update() {
        this.x += this.dx;
        this.y += this.dy;
        if (this.x < -200) this.x = canvas.width + 200;
        if (this.x > canvas.width + 200) this.x = -200;
        if (this.y < -200) this.y = canvas.height + 200;
        if (this.y > canvas.height + 200) this.y = -200;
      }
      draw() {
        ctx.font = `${this.fontSize}px 'Courier New', monospace`;
        ctx.fillStyle = this.color;
        ctx.fillText(this.text, this.x, this.y);
      }
    }

    function init() {
      commandParticles = [];
      for (let i = 0; i < numberOfCommands; i++) {
        commandParticles.push(new CommandParticle());
      }
    }
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < commandParticles.length; i++) {
        commandParticles[i].update();
        commandParticles[i].draw();
      }
      requestAnimationFrame(animate);
    }
    init();
    animate();
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchDataFromBackend = async () => {
      setIsLoading(true);
      try {
        const projectsResponse = await fetch("http://127.0.0.1:8000/api/projects/");
        const projectsData = await projectsResponse.json();
        setProjects(projectsData);

        const skillsResponse = await fetch("http://127.0.0.1:8000/api/skills/");
        const skillsData = await skillsResponse.json();
        setSkills(skillsData);
      } catch (error) {
        console.error("ERROR: Could not fetch data from the backend.", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDataFromBackend();
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    const formData = { name: e.target.name.value, email: e.target.email.value, message: e.target.message.value };
    try {
      const response = await fetch("http://127.0.0.1:8000/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        alert("Thank you for your message!");
        e.target.reset();
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting contact form:', error);
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    let timeout;
    const currentRole = roles[roleIndex];
    if (!isDeleting) {
      if (text !== currentRole) {
        timeout = setTimeout(() => setText(currentRole.substring(0, text.length + 1)), typingSpeed);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), delayBetweenRoles);
      }
    } else {
      if (text !== "") {
        timeout = setTimeout(() => setText(currentRole.substring(0, text.length - 1)), deletingSpeed);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 300) setShowScrollTop(true);
      else setShowScrollTop(false);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      const sections = containerRef.current.querySelectorAll(".animate-on-scroll");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      sections.forEach((section) => observer.observe(section));
      return () => observer.disconnect();
    }
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #0f2027; color: #eee; scroll-behavior: smooth; overflow-x: hidden; }
        #code-canvas { position: fixed; top: 0; left: 0; width: 100%; height: 100%; z-index: 0; }
        main, nav, footer, #scrollTopBtn { position: relative; z-index: 1; }
        #scrollTopBtn { z-index: 1100; }
        nav { z-index: 1000; }
        .modal-overlay { z-index: 2000; }
        #scrollTopBtn { position: fixed; bottom: 30px; right: 30px; background: #00ffd5; color: #0f2027; border: none; padding: 0.8rem 1.2rem; font-size: 1.2rem; font-weight: 700; border-radius: 50%; cursor: pointer; box-shadow: 0 0 15px #00ffd5; opacity: 0; visibility: hidden; transition: opacity 0.4s ease, visibility 0.4s ease; display: flex; justify-content: center; align-items: center; }
        #scrollTopBtn.show { opacity: 1; visibility: visible; }
        #scrollTopBtn:hover { background: #00e6c3; box-shadow: 0 0 25px #00e6c3; }
        
        @keyframes slideDown { from { transform: translateY(-100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(100px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

        nav { position: fixed; top: 0; width: 100%; background: rgba(15, 32, 39, 0.95); display: flex; justify-content: center; padding: 1rem 0; box-shadow: 0 2px 10px rgba(0,0,0,0.6); backdrop-filter: saturate(180%) blur(20px); animation: slideDown 0.8s ease-out forwards; }
        nav button { background: none; border: none; color: #eee; margin: 0 1rem; font-size: 1rem; cursor: pointer; transition: color 0.3s ease; font-weight: 600; padding: 0.3rem 0.5rem; position: relative; }
        nav button::after { content: ""; position: absolute; width: 0; height: 2px; bottom: 0; left: 50%; background-color: #00ffd5; transition: width 0.3s ease, left 0.3s ease; }
        nav button:hover { color: #00ffd5; }
        nav button:hover::after { width: 100%; left: 0; }
        header { min-height: 100vh; height: auto; display: flex; justify-content: center; align-items: center; padding: 5rem 2rem; position: relative; overflow: hidden; background: transparent; flex-direction: column; }
        .header-content { display: flex; align-items: center; justify-content: center; gap: 4rem; width: 100%; max-width: 1100px; opacity: 0; animation: slideUp 1s ease-out 0.2s forwards; }
        .header-text { display: flex; flex-direction: column; align-items: flex-start; text-align: left; }
        header h1 { font-size: 3.5rem; margin: 0; letter-spacing: 0.15em; text-transform: uppercase; text-shadow: 0 0 5px #00ffc8, 0 0 10px #00ffc8, 0 0 20px #00ffc8, 0 0 40px #00ffd5, 0 0 5px rgba(0,0,0,0.8); display: flex; align-items: baseline; }
        header h1 .greeting { font-size: 0.7em; color: #bbb; text-transform: none; letter-spacing: normal; margin-right: 15px; text-shadow: none; font-weight: 400; }
        header h2 { font-weight: 400; font-size: 1.8rem; margin: 1rem 0 2rem; min-height: 2.2rem; color: #00ffd5; font-family: 'Courier New', Courier, monospace; white-space: nowrap; border-right: 3px solid #00ffd5; animation: blink 0.7s steps(1) infinite; text-shadow: 0 0 10px #00ffd5, 0 0 3px rgba(0,0,0,0.8); }
        @keyframes blink { 0%, 100% { border-color: #00ffd5; } 50% { border-color: transparent; } }
        .btn-primary { background: #00ffd5; color: #0f2027; border: none; padding: 0.75rem 2.5rem; font-size: 1.3rem; font-weight: 700; border-radius: 30px; cursor: pointer; box-shadow: 0 0 12px #00ffd5, 0 0 25px #00ffd5, inset 0 0 9px #00ffd5; transition: background 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease; }
        .btn-primary:hover { background: #00e6c3; box-shadow: 0 0 20px #00e6c3, 0 0 40px #00e6c3, inset 0 0 15px #00e6c3; transform: translateY(-3px) scale(1.05); }
        
        .header-image-container { position: relative; width: 280px; height: 280px; border-radius: 50%; display: flex; justify-content: center; align-items: center; perspective: 1000px; }
        .profile-image { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; border: 4px solid #00ffd5; box-shadow: 0 0 15px #00ffd5, 0 0 35px #00ffd5, inset 0 0 10px #00ffd5; animation: pulse 2.5s infinite ease-in-out; transition: transform 0.4s ease, box-shadow 0.4s ease; z-index: 2; }
        .header-image-container:hover .profile-image { transform: scale(1.05) rotateY(10deg); box-shadow: 0 0 25px #00e6c3, 0 0 55px #00e6c3, inset 0 0 15px #00e6c3; }
        
        /* NEW STYLES FOR THE CIRCULING EFFECT */
        .header-image-container::before {
          content: '';
          position: absolute;
          width: calc(100% + 40px); /* Slightly larger than the image */
          height: calc(100% + 40px);
          border-radius: 50%;
          border: 4px dashed rgba(0, 255, 213, 0.7); /* Dashed border with glow */
          box-shadow: 0 0 20px rgba(0, 255, 213, 0.5), inset 0 0 10px rgba(0, 255, 213, 0.3);
          animation: rotateDashedBorder 12s linear infinite; /* Adjust speed as desired */
          z-index: 1;
          pointer-events: none;
        }

        @keyframes rotateDashedBorder {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        /* END NEW STYLES */

        @keyframes pulse { 0% { box-shadow: 0 0 15px #00ffd5, 0 0 35px #00ffd5, inset 0 0 10px #00ffd5; } 50% { box-shadow: 0 0 25px #00e6c3, 0 0 55px #00e6c3, inset 0 0 15px #00e6c3; } 100% { box-shadow: 0 0 15px #00ffd5, 0 0 35px #00ffd5, inset 0 0 10px #00ffd5; } }
        @keyframes rotateBorder { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes borderGlow { 0% { opacity: 0.7; transform: scale(1); } 50% { opacity: 1; transform: scale(1.02); } 100% { opacity: 0.7; transform: scale(1); } }
        .header-stats { display: flex; justify-content: center; gap: 3rem; margin-top: 4rem; padding: 1rem 2rem; background: rgba(15, 32, 39, 0.7); border: 1px solid rgba(0, 255, 213, 0.2); border-radius: 15px; backdrop-filter: blur(8px); width: 80%; max-width: 900px; box-shadow: 0 0 20px rgba(0, 255, 213, 0.2); flex-wrap: wrap; opacity: 0; animation: slideUp 1s ease-out 0.4s forwards; }
        .stat-item { text-align: center; color: #eee; flex: 1; min-width: 150px; }
        .stat-item strong { font-size: 2.8rem; color: #00ffd5; display: block; margin-bottom: 0.3rem; text-shadow: 0 0 10px #00ffd5; }
        .stat-item span { font-size: 0.9rem; color: #bbb; word-wrap: break-word; }
        section { max-width: 900px; margin: 6rem auto; padding: 2rem; background: rgba(15, 32, 39, 0.7); border: 1px solid rgba(0, 255, 213, 0.2); border-radius: 15px; backdrop-filter: blur(8px); scroll-margin-top: 80px; }
        .section-wide { max-width: 1200px; }
        .animate-on-scroll { opacity: 0; transform: translateY(30px); transition: opacity 1s ease, transform 1s ease; }
        section.visible { opacity: 1; transform: translateY(0); }
        h3 { font-size: 2rem; border-bottom: 2px solid #00ffd5; padding-bottom: 0.4rem; margin-bottom: 1.5rem; color: #00ffd5; user-select: none; }
        p { line-height: 1.7; font-size: 1.15rem; color: #ccc; margin-bottom: 1rem; }
        .about-subtitle { font-size: 1.5rem; color: #00ffd5; margin-top: 2rem; margin-bottom: 1rem; border-left: 4px solid #00ffd5; padding-left: 1rem; }
        .skills-breakdown { list-style: none; padding-left: 0; margin-top: 1rem; }
        .skills-breakdown li { color: #ccc; font-size: 1.1rem; line-height: 1.8; padding-left: 1.5rem; position: relative; margin-bottom: 0.5rem; }
        .skills-breakdown li::before { content: '◆'; position: absolute; left: 0; color: #00ffd5; font-size: 1rem; }
        .skills-list { margin-top: 1rem; max-width: 700px; user-select: none; }
        .skill-bar { background: #203a43; border-radius: 20px; overflow: hidden; height: 30px; margin-bottom: 15px; box-shadow: 0 0 10px #00ffd5aa; position: relative; transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .skill-bar:hover { transform: translateY(-5px) scale(1.03); box-shadow: 0 5px 30px #00e6c3; }
        .skill-bar span { display: block; height: 100%; width: 0; background: #00ffd5; border-radius: 20px; font-weight: 700; color: #0f2027; line-height: 30px; padding-left: 1rem; box-shadow: 0 0 15px #00ffd5; transition: width 1.4s ease, box-shadow 0.3s ease; }
        .skill-bar:hover span { box-shadow: 0 0 20px #ffffff; }
        @keyframes skeleton-glow { 0% { background-position: -200px 0; } 100% { background-position: calc(200px + 100%) 0; } }
        .skeleton-card { background-color: #203a43; border-radius: 15px; padding: 1.3rem; box-shadow: 0 0 15px rgba(0, 255, 213, 0.2); }
        .skeleton { background-color: #2c5364; border-radius: 8px; position: relative; overflow: hidden; }
        .skeleton.title { width: 60%; height: 1.4rem; margin-bottom: 1rem; }
        .skeleton.text { width: 100%; height: 1rem; margin-bottom: 0.5rem; }
        .skeleton.button { width: 120px; height: 35px; margin-top: 1.5rem; }
        .skeleton-skill { width: 100%; height: 30px; margin-bottom: 15px; }
        .skeleton::before { content: ''; position: absolute; top: 0; left: 0; height: 100%; width: 100%; background-image: linear-gradient(to right, #2c5364 0%, #3a6879 20%, #2c5364 40%, #2c5364 100%); background-repeat: no-repeat; background-size: 200px 100%; animation: skeleton-glow 1.5s linear infinite; }
        .projects-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(350px,1fr)); gap: 1.8rem; margin-top: 2rem; }
        .project-card { background: #203a43; border-radius: 15px; padding: 1.3rem; box-shadow: 0 0 15px #00ffd5; transition: transform 0.3s ease, box-shadow 0.3s ease; display: flex; flex-direction: column; justify-content: space-between; filter: drop-shadow(0 0 5px #00ffd5); }
        .project-card:hover { transform: translateY(-12px) scale(1.02); box-shadow: 0 0 40px #00e6c3; }
        .project-title { font-size: 1.4rem; font-weight: 700; margin-bottom: 0.6rem; color: #00ffd5; user-select: none; }
        .project-desc { flex-grow: 1; color: #ccc; font-size: 1.05rem; margin-bottom: 1.2rem; }
        .project-links { margin-top: 1rem; }
        .project-links a { color: #00ffd5; text-decoration: none; margin-right: 1.3rem; font-weight: 600; transition: color 0.3s ease; }
        .project-links a:hover { color: #00e6c3; }
        .project-video { border-radius: 12px; margin-top: 1rem; box-shadow: 0 0 18px #00ffd5, inset 0 0 15px #00ffd5; width: 100%; max-height: 240px; }
        .details-btn { background: none; border: 1px solid #00ffd5; color: #00ffd5; padding: 0.5rem 1rem; border-radius: 20px; cursor: pointer; transition: background-color 0.3s ease, color 0.3s ease; align-self: flex-start; margin-top: auto; }
        .details-btn:hover { background-color: #00ffd5; color: #0f2027; }
        .modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.8); backdrop-filter: blur(10px); display: flex; justify-content: center; align-items: center; }
        .modal-content { background: #203a43; padding: 2rem; border-radius: 15px; max-width: 700px; width: 90%; max-height: 90vh; overflow-y: auto; box-shadow: 0 0 40px #00e6c3; border: 1px solid #00e6c3; position: relative; }
        .modal-close-btn { position: absolute; top: 15px; right: 15px; background: none; border: none; color: #eee; font-size: 1.5rem; cursor: pointer; }
        form { display: flex; flex-direction: column; gap: 1rem; max-width: 600px; margin-top: 1rem; user-select: none; }
        input, textarea { padding: 0.85rem 1rem; border-radius: 12px; border: none; font-size: 1.1rem; resize: vertical; font-family: inherit; background: #142d36; color: #eee; box-shadow: inset 0 0 8px #00ffd5aa; transition: background-color 0.3s ease; }
        input:focus, textarea:focus { outline: 2px solid #00ffd5; background: #0e222a; color: #fff; }
        button[type="submit"] { background: #00ffd5; color: #0f2027; border: none; padding: 0.85rem 2.5rem; font-size: 1.15rem; font-weight: 700; border-radius: 30px; cursor: pointer; box-shadow: 0 0 18px #00ffd5; transition: background 0.3s ease, box-shadow 0.3s ease; align-self: flex-start; filter: drop-shadow(0 0 4px #00ffd5); }
        button[type="submit"]:hover { background: #00e6c3; box-shadow: 0 0 30px #00e6c3; }
        footer { text-align: center; padding: 2.5rem 1rem; color: #444; font-size: 0.9rem; background: #0f2027; margin-top: 6rem; user-select: none; }
        @media (max-width: 768px) {
          header { padding: 6rem 1rem 4rem 1rem; }
          .header-content { flex-direction: column-reverse; gap: 2.5rem; }
          .header-text { align-items: center; text-align: center; }
          header h1 { font-size: 2.5rem; flex-direction: column; }
          .profile-image, .header-image-container { width: 150px; height: 150px; }
          .header-image-container::before { width: calc(100% + 25px); height: calc(100% + 25px); }
          .projects-grid { grid-template-columns: 1fr; }
          nav button { margin: 0 0.5rem; font-size: 0.95rem; }
          .header-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; padding: 1.5rem 1rem; margin-top: 3rem; width: 100%; }
          .stat-item strong { font-size: 2rem; }
          .stat-item span { font-size: 0.8rem; }
        }
      `}</style>
      
      <canvas id="code-canvas"></canvas>

      <nav>
        <button onClick={() => scrollToSection("about")}>About</button>
        <button onClick={() => scrollToSection("skills")}>Skills</button>
        <button onClick={() => scrollToSection("projects")}>Projects</button>
        <button onClick={() => scrollToSection("contact")}>Contact</button>
      </nav>

      <main ref={containerRef}>
        <header>
          <div className="header-content">
            <div className="header-text">
              <h1>
                <span className="greeting">Hi there,</span> Ali Abbas
              </h1>
              <h2 aria-live="polite">{text}</h2>
              <button
                className="btn-primary"
                onClick={() => scrollToSection("contact")}
              >
                Hire Me
              </button>
            </div>
            <div className="header-image-container">
              <img 
                src="/static/profile-picture.jpg" 
                alt="Ali Abbas profile picture" 
                className="profile-image"
              />
            </div>
          </div>
          <div className="header-stats">
            <div className="stat-item">
              <strong><CountUp end={2} duration={1.5} enableScrollSpy scrollSpyDelay={200} suffix="+" /></strong>
              <span>Years of Experience</span>
            </div>
            <div className="stat-item">
              <strong><CountUp end={20} duration={1.5} enableScrollSpy scrollSpyDelay={200} suffix="+" /></strong>
              <span>Projects Completed</span>
            </div>
            <div className="stat-item">
              <strong><CountUp end={8} duration={1.5} enableScrollSpy scrollSpyDelay={200} suffix="+" /></strong>
              <span>Technologies Mastered</span>
            </div>
            <div className="stat-item">
              <strong><CountUp end={500} duration={1.5} enableScrollSpy scrollSpyDelay={200} suffix="+" /></strong>
              <span>Code Commits</span>
            </div>
          </div>
        </header>

        <section id="about" className="animate-on-scroll" tabIndex="-1" aria-labelledby="about-title">
          <h3 id="about-title">About Me</h3>
          <p>
            I am a <strong>Full Stack Developer</strong> with strong expertise in building modern, scalable, and efficient web applications.
          </p>
          <h4 className="about-subtitle">Core Skills</h4>
          <ul className="skills-breakdown">
            <li><strong>Backend:</strong> Python, Django, REST APIs, ORM</li>
            <li><strong>Frontend:</strong> JavaScript (ES6+), HTML5, CSS3, Tailwind CSS</li>
            <li><strong>Databases:</strong> MySQL, MongoDB, SQL & NoSQL principles</li>
            <li><strong>Full Stack:</strong> Authentication (JWT), real-time dashboards</li>
          </ul>
          <h4 className="about-subtitle">What I Do</h4>
          <p>
            I develop robust RESTful APIs and build modern UIs using React and Tailwind, focusing on turning ideas into impactful products.
          </p>
        </section>

        <section id="skills" className="animate-on-scroll" tabIndex="-1" aria-labelledby="skills-title">
          <h3 id="skills-title">Skills</h3>
          <div className="skills-list" aria-label="Skills with proficiency bars">
            {isLoading ? (
              Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="skeleton skeleton-skill"></div>
              ))
            ) : (
              skills.map((skill) => (
                <div className="skill-bar" key={skill.id} role="progressbar" aria-valuenow={skill.level} aria-valuemin="0" aria-valuemax="100" aria-label={skill.name}>
                  <span style={{ width: showScrollTop ? `${skill.level}%` : "0%" }}>
                    {skill.name}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>

        <section id="projects" className="animate-on-scroll section-wide">
          <h3>Projects</h3>
          <div className="projects-grid">
            {isLoading ? (
              Array.from({ length: 3 }).map((_, index) => (
                <div className="skeleton-card" key={index}>
                  <div className="skeleton title"></div>
                  <div className="skeleton text"></div>
                  <div className="skeleton text"></div>
                  <div className="skeleton button"></div>
                </div>
              ))
            ) : (
              projects.map((project) => (
                <article className="project-card" key={project.id}>
                  <div>
                    <div className="project-title">{project.title}</div>
                    <div className="project-desc">{project.description.substring(0, 100)}...</div>
                  </div>
                  <button className="details-btn" onClick={() => setSelectedProject(project)}>View Details</button>
                </article>
              ))
            )}
          </div>
        </section>
        
        <section id="contact" className="animate-on-scroll">
          <h3>Contact Me</h3>
          <p>Feel free to reach out for collaborations or job opportunities!</p>
          <form onSubmit={handleContactSubmit}>
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <textarea name="message" rows="5" placeholder="Your Message" required></textarea>
            <button type="submit" disabled={isSending}>
              {isSending ? "Sending..." : "Send"}
            </button>
          </form>
        </section>
      </main>

      <footer>
        &copy; {new Date().getFullYear()} Ali Abbas. All rights reserved.
      </footer>

      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedProject(null)}>&times;</button>
            <h3 className="project-title">{selectedProject.title}</h3>
            <p className="project-desc">{selectedProject.description}</p>
            <div className="project-links">
              <a href={selectedProject.githubLink} target="_blank" rel="noopener noreferrer">GitHub</a>
              {selectedProject.liveDemoLink && ( <a href={selectedProject.liveDemoLink} target="_blank" rel="noopener noreferrer">Live Demo</a> )}
            </div>
            {selectedProject.videoUrl && (
              <video className="project-video" controls preload="metadata" src={selectedProject.videoUrl} />
            )}
          </div>
        </div>
      )}

      <button id="scrollTopBtn" onClick={scrollToTop} className={showScrollTop ? "show" : ""}>↑</button>
    </>
  );
}