import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Phone, Menu, X,
  ShieldCheck, BrainCircuit, Code2, FlaskConical, Terminal, ExternalLink,
  FileText, Cpu, LockKeyhole, ChevronRight, Sparkles
} from "lucide-react";
import "./styles.css";
import SentinelAI from "./SentinelAI";

/*
  CONTENT CHECKLIST
  Replace the placeholders in this file before publishing:
  - Add verified education, dates, location and contact details.
  - Add real GitHub/LinkedIn URLs and your resume PDF at /public/resume.pdf.
  - Add accurate project status, repositories, screenshots and technical details.
  Never present planned or unfinished work as completed research or production software.
*/
const profile = {
  name: "Jitendra Reddy Tamma",
  role: "AI / ML · Cybersecurity · Software Engineering",
  headline: "Building intelligent systems. Designing for security. Exploring what’s next.",
  intro: "I’m an aspiring technology professional interested in the intersection of artificial intelligence, cybersecurity and software engineering. I enjoy turning technical ideas into practical systems and exploring how intelligent tools can make digital environments safer.",
  email: "jitendrareddyt27@gmail.com",
  phone: "+91 8142811925",
  github: "https://github.com/TammaReddy123",
  linkedin: "https://www.linkedin.com/in/jitendra-reddy-tamma-39b3882b7",
  location: "India",
  education: "B.Tech in Information Technology · Vignan’s Lara Institute of Technology and Science",
  educationDetail: "2022–2026 · Vadlamudi, Andhra Pradesh",
};

const focusAreas = [
  { icon: BrainCircuit, title: "Artificial Intelligence", text: "Machine learning, applied AI and language-model-powered systems." },
  { icon: ShieldCheck, title: "Cybersecurity", text: "Threat detection, security-minded engineering and trustworthy systems." },
  { icon: Code2, title: "Software Engineering", text: "Building usable applications, APIs and maintainable technical solutions." },
  { icon: FlaskConical, title: "Research & Exploration", text: "Formulating questions, evaluating approaches and communicating results." },
];

const skills = [
  { group: "Programming", items: ["Python", "JavaScript", "SQL", "HTML", "CSS"] },
  { group: "AI & Machine Learning", items: ["Machine Learning", "Deep Learning", "TensorFlow", "LLMs", "NLP", "Computer Vision"] },
  { group: "AI Engineering", items: ["RAG", "Sentence Transformers", "Text Embeddings", "Vector Search", "SHAP"] },
  { group: "Backend & Databases", items: ["FastAPI", "REST APIs", "PostgreSQL", "JWT Authentication"] },
  { group: "Cybersecurity", items: ["Cybersecurity Fundamentals", "API Security", "Linux / Ubuntu", "Kali Linux", "MITRE ATT&CK", "NIST Framework"] },
  { group: "Tools & Platforms", items: ["Git", "GitHub", "Postman", "IBM Cloud", "Streamlit"] },
];

const projects = [
  {
    number: "01",
    name: "Cyber Threat Detector",
    type: "Cybersecurity · Web Application",
    status: "Live",
    url: "https://cyber-threat-detector.vercel.app/",
    description: "A web-based cybersecurity project focused on helping users examine potential cyber threats and suspicious digital activity.",
    highlights: [
      "Interactive threat-detection interface",
      "Cybersecurity-focused analysis workflow",
      "Deployed web application"
    ],
    stack: ["Cybersecurity", "Web Development", "Threat Detection"],
    note: "Open the live deployment to explore the current features."
  },
  {
    number: "02",
    name: "CareerPath AI",
    type: "Artificial Intelligence · Career Guidance",
    status: "Live",
    url: "https://careerpath-ai-mu.vercel.app/",
    description: "An AI-powered career guidance application designed to help users explore career directions and make more informed decisions about their professional development.",
    highlights: [
      "AI-assisted career guidance",
      "Career exploration and planning",
      "Deployed web application"
    ],
    stack: ["Artificial Intelligence", "Web Development", "Career Guidance"],
    note: "Open the live deployment to explore the current features."
  }
];

const researchPapers = [
  {
    number: "01",
    status: "Publication status not confirmed",
    title: "A Multi-Stage Computer Vision Approach for Food Image Analysis and Nutritional Estimation Using Depth-Guided Geometric Reasoning",
    contribution: "Fourth author",
    area: "Computer Vision · Deep Learning · Nutritional Estimation",
    summary: "A multi-stage vision pipeline that detects and classifies food, segments individual items, estimates portion geometry from monocular depth, and maps estimated portions to nutritional values using the USDA food database.",
    tags: ["YOLOv8n", "EfficientNet-B3", "SAM", "MiDaS", "USDA Food Database"],
    detailHeading: "RESEARCH APPROACH",
    details: ["YOLOv8n food detection", "EfficientNet-B3 food classification", "SAM segmentation and MiDaS depth estimation", "Depth-guided volume and nutritional estimation"],
    metrics: [
      { value: "0.821", label: "Detection mAP@0.5" },
      { value: "90.22%", label: "Classification accuracy" },
      { value: "11.7%", label: "Portion mean relative error" },
      { value: "11.2 ms", label: "Reported total latency" }
    ],
    link: "https://doi.org/10.5281/zenodo.19438932"
  },
  {
    number: "02",
    status: "Publication status not confirmed",
    title: "Knowledge Representation and Similarity Retrieval in Relational Databases for Student Performance Prediction",
    contribution: "Third author",
    area: "Data & Knowledge Engineering · Educational Analytics · Database Systems",
    summary: "This paper introduces RAML-DB, a database-resident Retrieval Augmented Machine Learning architecture for student performance prediction. It converts heterogeneous student records into semantic representations, stores and retrieves embeddings within PostgreSQL using pgvector, and combines retrieved peer context with structured attributes for XGBoost-based prediction on the UCI Student Performance dataset.",
    tags: ["Sentence-BERT", "PostgreSQL", "pgvector", "RAML-DB", "XGBoost", "SHAP"],
    detailHeading: "METHODOLOGY",
    details: ["Preprocess and serialize heterogeneous student records", "Generate semantic embeddings using Sentence-BERT", "Store, index and retrieve vectors with PostgreSQL / pgvector", "Fuse retrieved context with structured features and predict using XGBoost", "Use SHAP values for feature attribution and interpretation"],
    metrics: [
      { value: "3.33", label: "RMSE (RAML-DB)" },
      { value: "2.50", label: "MAE (RAML-DB)" },
      { value: "0.78", label: "R² score" },
      { value: "92.4%", label: "Retrieval recall @5" }
    ],
    link: null
  }
];

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [["About","about"],["Focus","focus"],["Projects","projects"],["SentinelAI","sentinelai"],["Research","research"],["Skills","skills"],["Experience","experience"],["Contact","contact"]];
  const closeMenu = () => setMenuOpen(false);
  return <div className="app-shell">
    <style>{`
      .research-showcase{position:relative;margin-top:34px;padding:clamp(22px,4vw,48px);overflow:hidden;border:1px solid rgba(75,157,255,.22);border-radius:28px;background:radial-gradient(ellipse at 72% 8%,rgba(20,91,190,.24),transparent 38%),linear-gradient(135deg,#071426 0%,#0b1b32 52%,#081323 100%);box-shadow:0 28px 80px rgba(0,0,0,.28)}
      .research-showcase:before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(130deg,transparent 45%,rgba(20,108,220,.09) 45.1%,transparent 70%);opacity:.9}
      .research-showcase-inner{position:relative;z-index:1}
      .research-showcase-head{max-width:780px;margin:0 0 34px}
      .research-kicker{display:flex;align-items:center;gap:12px;color:#46a8ff;font-size:11px;font-weight:800;letter-spacing:.24em;text-transform:uppercase}
      .research-kicker:before{content:"";width:42px;height:3px;border-radius:9px;background:#2997ff}
      .research-showcase-title{font-size:clamp(34px,5vw,62px);line-height:1.02;letter-spacing:-.055em;margin:18px 0 14px;color:#f5f8ff;font-weight:800}
      .research-showcase-title span{color:#319cff}
      .research-showcase-subtitle{max-width:650px;color:#b8cce7;font-size:clamp(15px,1.5vw,19px);line-height:1.65;margin:0}
      .research-card-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;align-items:stretch}
      .research-modern-card{min-width:0;display:flex;flex-direction:column;padding:clamp(20px,2.4vw,30px);border:1px solid rgba(58,158,255,.72);border-radius:18px;background:linear-gradient(145deg,rgba(20,38,65,.96),rgba(11,26,47,.98));box-shadow:0 18px 48px rgba(0,0,0,.22);transition:transform .25s ease,border-color .25s ease,box-shadow .25s ease}
      .research-modern-card:hover{transform:translateY(-5px);border-color:#69bdff;box-shadow:0 24px 56px rgba(0,0,0,.3),0 0 28px rgba(28,135,255,.09)}
      .research-card-top{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:22px;flex-wrap:wrap}
      .research-number{display:flex;align-items:center;gap:13px;padding:9px 15px;border-radius:12px;background:linear-gradient(110deg,#168cff,#173e70);color:white;font-weight:800}
      .research-number strong{font-size:34px;line-height:1;letter-spacing:-.05em}
      .research-number span{border-left:1px solid rgba(255,255,255,.45);padding-left:13px;font-size:12px;letter-spacing:.08em}
      .research-status{font-size:11px;line-height:1.35;color:#d4e5fa;border:1px solid rgba(188,215,247,.48);border-radius:99px;padding:8px 11px}
      .research-category{font-size:10px;letter-spacing:.17em;text-transform:uppercase;color:#63b6ff;font-weight:800;margin:0 0 12px}
      .research-modern-card h3{font-size:clamp(22px,2.2vw,30px);line-height:1.2;letter-spacing:-.035em;color:#f6f8fd;margin:0 0 14px}
      .research-card-rule{width:56px;height:4px;border-radius:9px;background:#269cff;margin:0 0 15px}
      .research-card-summary{font-size:14px;line-height:1.7;color:#bfd0e7;margin:0 0 18px}
      .research-tag-list{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px}
      .research-tag{font-size:11px;color:#e5efff;padding:7px 11px;border-radius:99px;background:rgba(96,148,210,.18);border:1px solid rgba(133,180,235,.25)}
      .research-metric-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;border:1px solid rgba(111,163,224,.25);border-radius:13px;background:rgba(5,17,33,.36);padding:12px 4px;margin:0 0 18px}
      .research-metric{min-width:0;text-align:center;padding:4px 7px;border-right:1px solid rgba(130,171,221,.25)}
      .research-metric:last-child{border-right:0}
      .research-metric b{display:block;color:#f7fbff;font-size:clamp(16px,1.6vw,22px);line-height:1.25;letter-spacing:-.03em}
      .research-metric span{display:block;color:#b9cce5;font-size:10px;line-height:1.35;margin-top:5px}
      .research-methods{margin:0 0 18px;padding:15px 16px;border-radius:12px;background:rgba(5,17,33,.32);border:1px solid rgba(111,163,224,.2)}
      .research-methods strong{display:block;color:#75bdff;font-size:10px;letter-spacing:.14em;margin-bottom:9px}
      .research-methods ul{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 16px;margin:0;padding-left:16px;color:#c6d7ed;font-size:12px;line-height:1.5}
      .research-card-bottom{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:auto;padding-top:16px;border-top:1px solid rgba(132,174,224,.25)}
      .research-author{display:flex;align-items:center;gap:9px;color:#c5d8f0;font-size:13px}
      .research-author svg{flex-shrink:0;color:#e8f2ff}
      .research-card-link{display:inline-flex;align-items:center;gap:9px;color:#39aaff;font-weight:800;font-size:12px;letter-spacing:.04em;text-decoration:none;white-space:nowrap}
      .research-card-link:hover{color:#9bd5ff}
      @media(max-width:900px){.research-card-grid{grid-template-columns:1fr}.research-modern-card h3{font-size:clamp(23px,4vw,30px)}}
      @media(max-width:520px){.research-showcase{padding:20px 15px;border-radius:20px}.research-card-top{align-items:flex-start}.research-status{max-width:180px}.research-metric-grid{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:10px}.research-metric:nth-child(2){border-right:0}.research-metric:nth-child(3){border-top:1px solid rgba(130,171,221,.2);padding-top:10px}.research-metric:nth-child(4){border-top:1px solid rgba(130,171,221,.2);border-right:0;padding-top:10px}.research-methods ul{grid-template-columns:1fr}.research-card-bottom{align-items:flex-start;flex-direction:column}.research-showcase-title{font-size:36px}}
      .experience-list{display:grid;gap:16px;margin-top:30px}
      .experience-card{display:grid;grid-template-columns:190px minmax(0,1fr);gap:26px;padding:26px 28px;border:1px solid var(--line,rgba(130,171,221,.22));border-radius:18px;background:rgba(255,255,255,.025);transition:border-color .2s ease,transform .2s ease}
      .experience-card:hover{transform:translateY(-3px);border-color:rgba(49,156,255,.55)}
      .experience-date{font-size:11px;font-weight:800;letter-spacing:.12em;color:var(--accent,#319cff);padding-top:4px}
      .experience-main .eyebrow{font-size:10px;letter-spacing:.16em}
      .experience-main h3{font-size:clamp(20px,2.3vw,26px);line-height:1.2;margin:9px 0 6px}
      .experience-company{font-weight:650;margin:0 0 13px;color:var(--text,#eef4ff)}
      .experience-main ul{padding-left:19px;margin:0 0 16px;color:var(--muted,#b8cce7);line-height:1.7;font-size:14px}
      .experience-tags{display:flex;flex-wrap:wrap;gap:8px}
      .experience-tags span{padding:6px 10px;border:1px solid rgba(110,160,220,.25);border-radius:99px;font-size:11px;color:var(--muted,#b8cce7)}
      @media(max-width:640px){.experience-card{grid-template-columns:1fr;gap:12px;padding:21px}.experience-date{font-size:10px}}
    `}</style>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">JT<span>.</span></span><span className="brand-caption">PORTFOLIO / 2026</span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>{nav.map(([label,id])=><a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>)}<a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s connect <ArrowUpRight size={14}/></a></nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.6}} className="availability"><span className="pulse"/> OPEN TO OPPORTUNITIES <span className="availability-sep">/</span> {profile.location.toUpperCase()}</motion.div>
          <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.1}}>Hello, I’m<br/><span>Jitendra Reddy</span><br/>Tamma<span className="accent-dot">.</span></motion.h1>
          <motion.p className="hero-role" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.25}}>{profile.role}</motion.p>
          <motion.p className="hero-intro" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.35}}>{profile.headline}</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.45}}>
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={16}/></a>
            <a className="button button-ghost" href="#about">About me <ArrowDownRight size={16}/></a>
          </motion.div>
          <div className="hero-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ExternalLink size={12}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ExternalLink size={12}/></a><a href={`mailto:${profile.email}`}><Mail size={17}/> Email</a></div>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.2}}>
          <div className="visual-top"><span>FIELD NOTES / 001</span><span className="live-dot">● SYSTEMS THINKING</span></div>
          <div className="orbital">
            <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
            <div className="core"><BrainCircuit size={48}/><span>AI × SEC</span></div>
            <div className="orbit-node node-one"><ShieldCheck size={19}/></div><div className="orbit-node node-two"><Code2 size={19}/></div><div className="orbit-node node-three"><FlaskConical size={19}/></div>
          </div>
          <div className="visual-bottom"><span>INTELLIGENCE</span><span>+ SECURITY</span><span>+ ENGINEERING</span></div>
          <div className="visual-index">01 — 03</div>
        </motion.div>
        <div className="hero-foot"><span>SCROLL TO EXPLORE</span><div className="scroll-line"/></div>
      </section>

      <section className="section-wrap section-block" id="about">
        <SectionHeading eyebrow="01 / THE PERSON BEHIND THE CODE" title="Curiosity, translated into code." text="A little about my background, what motivates me and the kind of problems I want to work on."/>
        <div className="about-grid">
          <div className="about-main"><p className="large-copy">{profile.intro}</p><p className="body-copy">My goal is to develop a strong engineering foundation while building a thoughtful body of practical and research-oriented work. I value clear problem definition, responsible use of AI, secure design and honest evaluation.</p><div className="about-tags"><span>Curious by nature</span><span>Research-minded</span><span>Builder’s mindset</span></div></div>
          <div className="profile-panel"><div className="panel-label"><span>PROFILE SNAPSHOT</span><span>↗</span></div><div className="profile-row"><span>EDUCATION</span><strong>{profile.education}</strong></div><div className="profile-row"><span>DETAILS</span><strong>{profile.educationDetail}</strong></div><div className="profile-row"><span>LOCATION</span><strong>{profile.location}</strong></div><div className="profile-row"><span>INTERESTS</span><strong>AI · Security · Research</strong></div><a className="text-link" href="#contact">Get in touch <ArrowUpRight size={15}/></a></div>
        </div>
      </section>

      <section className="section-wrap section-block" id="focus">
        <SectionHeading eyebrow="02 / WHAT I’M EXPLORING" title="Four connected disciplines." text="I’m interested in how these areas come together to solve meaningful technical problems."/>
        <div className="focus-grid">{focusAreas.map((item,i)=><motion.article className="focus-card" key={item.title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="card-top"><item.icon size={22}/><span>0{i+1}</span></div><h3>{item.title}</h3><p>{item.text}</p><div className="card-rule"/></motion.article>)}</div>
      </section>

      <section className="section-wrap section-block" id="projects">
        <SectionHeading eyebrow="03 / SELECTED WORK" title="Projects with a purpose." text="A growing collection of practical experiments and engineering work. Each project should show the problem, the approach, the evidence and what I learned."/>
        <div className="project-list">{projects.map(p=><article className="project-card" key={p.number}><div className="project-number">{p.number}</div><div className="project-content"><div className="project-meta"><span>{p.type}</span><span className="status">{p.status}</span></div><h3>{p.name}</h3><p className="project-description">{p.description}</p><div className="project-detail-grid"><div><span className="mini-label">DESIGN / KEY ELEMENTS</span><ul>{p.highlights.map(h=><li key={h}>{h}</li>)}</ul></div><div><span className="mini-label">TECHNOLOGY AREAS</span><div className="tech-tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div></div></div><p className="project-note"><Sparkles size={14}/>{p.note}</p><a className="text-link project-live-link" href={p.url} target="_blank" rel="noreferrer">View live project <ExternalLink size={15}/></a></div><a className="project-arrow" href={p.url} target="_blank" rel="noreferrer" aria-label={`Open ${p.name}`}><ArrowUpRight size={22}/></a></article>)}</div>
    
      </section>

      {/* SentinelAI is a standalone section with id="sentinelai" inside SentinelAI.jsx */}
      <SentinelAI />

      {/* Research Papers section */}
      <section className="section-wrap section-block" id="research">
        <div className="research-showcase">
          <div className="research-showcase-inner">
            <div className="research-showcase-head">
              <div className="research-kicker">Research & Publications</div>
              <h2 className="research-showcase-title">Research that builds<br/><span>intelligent</span> systems.</h2>
              <p className="research-showcase-subtitle">Exploring AI, computer vision and data-driven systems through collaborative research.</p>
            </div>
            <div className="research-card-grid">
              {researchPapers.map((paper)=><article className="research-modern-card" key={paper.number}>
                <div className="research-card-top">
                  <div className="research-number"><strong>{paper.number}</strong><span>PAPER {paper.number}</span></div>
                  <span className="research-status">● {paper.status}</span>
                </div>
                
                <p className="research-category">{paper.area}</p>
                <h3>{paper.title}</h3>
                <div className="research-card-rule"/>
                <p className="research-card-summary">{paper.summary}</p>
                <div className="research-tag-list">{paper.tags.map(tag=><span className="research-tag" key={tag}>{tag}</span>)}</div>
                {paper.metrics && <div className="research-metric-grid">{paper.metrics.map(metric=><div className="research-metric" key={metric.label}><b>{metric.value}</b><span>{metric.label}</span></div>)}</div>}
                <div className="research-methods"><strong>{paper.detailHeading}</strong><ul>{paper.details.map(item=><li key={item}>{item}</li>)}</ul></div>
                <div className="research-card-bottom">
                  <div className="research-author"><FileText size={17}/>{paper.contribution}</div>
                  {paper.link ? <a className="research-card-link" href={paper.link} target="_blank" rel="noreferrer">VIEW DOI RECORD <ArrowUpRight size={16}/></a> : <span className="research-card-link" aria-label="Paper link not provided">PAPER LINK TO BE ADDED</span>}
                </div>
              </article>)}
            </div>

          </div>
        </div>
      </section>

      <section className="section-wrap section-block" id="skills">
        <SectionHeading eyebrow="05 / TOOLKIT" title="Tools I work with." text="A structured overview of my current technical toolkit. Skill levels and evidence can be added as projects mature."/>
        <div className="skills-grid">{skills.map((s,i)=><div className="skill-group" key={s.group}><div className="skill-head"><span>0{i+1}</span><h3>{s.group}</h3></div><div className="skill-items">{s.items.map(item=><span key={item}>{item}</span>)}</div></div>)}</div>
        <div className="skills-foot"><Terminal size={17}/> I believe skills are best demonstrated through working code, clear documentation and measurable results.</div>
      </section>

      <section className="section-wrap section-block" id="experience">
        <SectionHeading eyebrow="06 / PROFESSIONAL EXPERIENCE" title="Learning through practical work." text="Internship experience across cybersecurity, Python development and generative AI."/>
        <div className="experience-list">
          <article className="experience-card"><div className="experience-date">MAY 2025 — JUL 2025</div><div className="experience-main"><span className="eyebrow">ONLINE INTERNSHIP</span><h3>Generative AI with IBM Cloud Intern</h3><p className="experience-company">SmartBridge Educational Services Pvt. Ltd.</p><ul><li>Built EduTutor, an AI-powered quiz platform using Streamlit and Python.</li><li>Deployed the application on IBM Cloud with real-time interactivity, authentication and analytics.</li></ul><div className="experience-tags"><span>Generative AI</span><span>Python</span><span>Streamlit</span><span>IBM Cloud</span></div></div></article>
          <article className="experience-card"><div className="experience-date">JUN 2024 — AUG 2024</div><div className="experience-main"><span className="eyebrow">ONLINE INTERNSHIP</span><h3>Python Developer Intern</h3><p className="experience-company">Main Flow Services and Technologies</p><ul><li>Developed a restaurant management system with a graphical interface using Python and Tkinter.</li><li>Built a dynamic USD currency converter using Python, Tkinter and API integration.</li></ul><div className="experience-tags"><span>Python</span><span>Tkinter</span><span>API Integration</span></div></div></article>
          <article className="experience-card"><div className="experience-date">JUN 2024 — JUL 2024</div><div className="experience-main"><span className="eyebrow">ONLINE INTERNSHIP</span><h3>Cybersecurity Intern</h3><p className="experience-company">IBM SkillsBuild · APSSDC · Edunet Foundation</p><ul><li>Gained hands-on experience with Kali Linux and penetration-testing tools.</li><li>Applied fundamental cybersecurity concepts through practical security exercises.</li></ul><div className="experience-tags"><span>Cybersecurity</span><span>Kali Linux</span><span>Penetration Testing</span></div></div></article>
        </div>
      </section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><span className="eyebrow">07 / START A CONVERSATION</span><h2>Have a problem<br/>worth solving<span className="accent-dot">?</span></h2><p>I’m interested in connecting with engineering teams, researchers, professors and collaborators working across AI, cybersecurity and software development.</p><a className="button button-primary" href={`mailto:${profile.email}?subject=Let's%20connect`}>Say hello <ArrowUpRight size={16}/></a><div className="contact-links"><a href={`mailto:${profile.email}`}><Mail size={17}/> {profile.email}</a><a href={`tel:${profile.phone.replace(/\s/g, "")}`}><Phone size={17}/> {profile.phone}</a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ExternalLink size={12}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ExternalLink size={12}/></a></div></div></section>
    </main>
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">JT<span>.</span></span></a><span>© {new Date().getFullYear()} Jitendra Reddy Tamma. Built with intention.</span><a href="#home">BACK TO TOP ↑</a></footer>
  </div>;
}
createRoot(document.getElementById("root")).render(<App/>);
