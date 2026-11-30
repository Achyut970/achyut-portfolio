import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import {
  ArrowUpRight, ArrowRight, Menu, X, Mail, MapPin, Github, Linkedin,
  Download, Database, Code2, BarChart3, Workflow, GraduationCap,
  BriefcaseBusiness, Award, Sparkles, ExternalLink, FileText, Layers,
  Terminal, ChartNoAxesCombined, Send
} from 'lucide-react';
import './styles.css';

const nav = [['Home','home'],['About','about'],['Experience','experience'],['Projects','projects'],['Skills','skills'],['Education','education'],['Contact','contact']];

const skills = [
  { title:'Data Analytics', icon:BarChart3, items:['Python','Pandas','SQL','Microsoft Excel','Power BI','Data Cleaning','Exploratory Analysis'] },
  { title:'Databases', icon:Database, items:['PostgreSQL','MySQL','SQL Server','Querying','Database Concepts'] },
  { title:'Business Analytics', icon:ChartNoAxesCombined, items:['Business Reporting','Data Interpretation','Forecasting Fundamentals','Marketing Analytics','Problem Solving'] },
  { title:'Technology & DevOps', icon:Workflow, items:['Jenkins','Docker','Kubernetes','CI/CD','Java','Git','Linux','SonarQube'] }
];

const projects = [
  {
    number:'01', category:'BUSINESS ANALYTICS', title:'Reliance Retail — Data Analysis',
    description:'An analytical assignment using retail data to explore transaction-level information, combine related datasets and validate data quality before analysis.',
    stack:['Python','Pandas','SQL','Excel'], featured:true,
    highlights:['Merged transaction, store, product and customer data','Checked merge validation and unmatched identifiers','Reviewed duplicate transaction records'],
    link:'', linkLabel:'Academic project'
  },
  {
    number:'02', category:'DATABASE RESEARCH', title:'PostgreSQL — UUIDv4 vs UUIDv7',
    description:'A database-focused exploration comparing UUID versions in PostgreSQL, with attention to identifier generation and database performance considerations.',
    stack:['PostgreSQL','SQL','Database Research'], featured:true,
    highlights:['Explored UUIDv4 and UUIDv7','Focused on PostgreSQL database behaviour','Documented technical findings'],
    link:'https://dev.to/achyut_08', linkLabel:'Read technical articles'
  },
  {
    number:'03', category:'DEVOPS & CI/CD', title:'DevOps Web Application',
    description:'A Java web application workflow configured with Jenkins and Maven, including WAR packaging and a staging deployment step to Apache Tomcat.',
    stack:['Java','Maven','Jenkins','Tomcat'], featured:false,
    highlights:['Configured a Jenkins declarative pipeline','Automated Maven package creation','Configured a staging deployment workflow'],
    link:'https://github.com/Achyut970/devOpsWeb', linkLabel:'View repository'
  },
  {
    number:'04', category:'DEVOPS AUTOMATION', title:'Container & Kubernetes Pipeline',
    description:'A CI/CD pipeline configuration bringing together a Maven build, Docker image workflow and Kubernetes deployment resources.',
    stack:['Jenkins','Docker','Kubernetes','Maven'], featured:false,
    highlights:['Configured pipeline stages for build and image creation','Included Docker Hub push configuration','Added Kubernetes Deployment and Service manifests'],
    link:'https://github.com/Achyut970/devops-automation', linkLabel:'View repository'
  },
  {
    number:'05', category:'BUSINESS OPERATIONS', title:'HomeServe — Service Request Tracker',
    description:'A structured service-request tracking sheet designed to organize customer complaints, appliance categories, locations and request dates for operational follow-up.',
    stack:['Google Sheets','Excel','Operations'], featured:false,
    highlights:['Designed a clear service-request data structure','Organized customer and complaint information','Created a foundation for operational reporting'],
    link:'', linkLabel:'Class assignment'
  },
  {
    number:'06', category:'MARKETING ANALYTICS', title:'BloomLume — Scented Candle Business',
    description:'A student business project exploring product pricing, cost structure, packaging and brand presentation for a scented-candle concept.',
    stack:['Pricing Strategy','Cost Analysis','Branding'], featured:false,
    highlights:['Compared product cost and selling price points','Considered packaging in product costing','Developed brand and marketing materials'],
    link:'https://instagram.com/bloom.lume', linkLabel:'View brand'
  }
];

const experience = [
  {
    period:'2023', role:'Graduate Engineer Trainee', company:'NEC Corporation',
    description:'Early-career experience in a technology and DevOps environment, building a foundation in software delivery, automation and engineering collaboration.',
    bullets:['Worked with DevOps tools and software delivery concepts','Gained exposure to Jenkins, Docker, Kubernetes and CI/CD workflows','Built and configured Java application and automation pipeline projects']
  },
  {
    period:'FREELANCE · 3+ YEARS', role:'Technical Content Writer', company:'Independent / Freelance',
    description:'Writing and explaining technical topics for developer and technology audiences.',
    bullets:['Created technical tutorials and database-focused articles','Explained programming and PostgreSQL concepts in a practical way','Published technical writing on Dev.to']
  }
];

const certificates = [
  {name:'Data Analytics Master Course With Gen AI',issuer:'IIM Skills',date:'June 2026',preview:'/assets/certificates/iim-skills-preview.png',file:'/assets/certificates/iim-skills-data-analytics-gen-ai.pdf'},
  {name:'NEC Gakkou Programme — Fresher Training',issuer:'NEC Corporation India',date:'FY 2022–23',preview:'/assets/certificates/nec-preview.png',file:'/assets/certificates/nec-gakkou-training.pdf'},
  {name:'AI in Spreadsheets',issuer:'Ernst & Young Associates LLP',date:'October 2026',preview:'/assets/certificates/ey-ai-in-spreadsheets-preview.png',file:'/assets/certificates/ey-ai-in-spreadsheets.pdf'},
  {name:'Prompt Engineering for Study and Work',issuer:'Ernst & Young Associates LLP',date:'October 2026',preview:'/assets/certificates/ey-prompt-engineering-for-study-and-work-preview.png',file:'/assets/certificates/ey-prompt-engineering-for-study-and-work.pdf'},
  {name:'Agentic AI',issuer:'Ernst & Young Associates LLP',date:'November 2026',preview:'/assets/certificates/ey-agentic-ai-preview.png',file:'/assets/certificates/ey-agentic-ai.pdf'},
  {name:'Responsible AI & Ethics',issuer:'Ernst & Young Associates LLP',date:'November 2026',preview:'/assets/certificates/ey-responsible-ai-ethics-preview.png',file:'/assets/certificates/ey-responsible-ai-ethics.pdf'}
];

function Reveal({children,delay=0,className=''}) {
  return <motion.div className={className} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.55,delay}}>{children}</motion.div>;
}
function Heading({eyebrow,title,accent}) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title} <em>{accent}</em></h2></div>;
}

function App() {
  const [menuOpen,setMenuOpen] = useState(false);
  const [showAll,setShowAll] = useState(false);
  const [form,setForm] = useState({name:'',email:'',message:''});
  const go = id => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({behavior:'smooth'}); };
  const send = e => {
    e.preventDefault();
    const subject = encodeURIComponent('Portfolio enquiry from '+form.name);
    const body = encodeURIComponent('Name: '+form.name+'\nEmail: '+form.email+'\n\n'+form.message);
    window.location.href = 'mailto:tripathiachyut2002@gmail.com?subject='+subject+'&body='+body;
  };
  const visibleProjects = showAll ? projects : projects.slice(0,4);
  return <>
    <header className="header">
      <a className="wordmark" href="#home" onClick={e=>{e.preventDefault();go('home')}}>achyut<span>.</span></a>
      <nav className={menuOpen?'navigation is-open':'navigation'}>{nav.map(([label,id])=><a key={id} href={'#'+id} onClick={e=>{e.preventDefault();go(id)}}>{label}</a>)}</nav>
      <a className="header-cta" href="mailto:tripathiachyut2002@gmail.com">Let's connect <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" aria-label="Toggle menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-grid"></div><div className="hero-orb"></div>
        <div className="hero-content">
          <div className="availability"><span></span> OPEN TO LEARNING & OPPORTUNITIES</div>
          <p className="hero-kicker">BUSINESS ANALYTICS · DATA · TECHNOLOGY</p>
          <h1>Making data<br/>make <em>sense.</em></h1>
          <p className="hero-description">I’m Achyut Tripathi — an MBA Business Analytics student with a Computer Science background and hands-on experience in technology and DevOps.</p>
          <p className="hero-description secondary">I enjoy turning information into insights, solving practical problems and connecting technical thinking with business decisions.</p>
          <div className="hero-buttons"><button className="button button-primary" onClick={()=>go('projects')}>Explore projects <ArrowUpRight size={17}/></button><a className="button button-outline" href="/assets/Achyut-Tripathi-Resume.pdf" target="_blank" rel="noreferrer"><Download size={16}/> Download resume</a></div>
          <div className="hero-meta"><span><MapPin size={14}/> INDIA</span><span>CURIOUS MIND. ANALYTICAL APPROACH.</span></div>
        </div>
        <div className="hero-visual">
          <div className="portrait-frame"><div className="portrait-backdrop"></div><img src="/assets/images/achyut-profile.jpg" alt="Portrait of Achyut Tripathi"/><div className="portrait-label"><span>ACHYUT TRIPATHI</span><span>01 / ANALYTICS</span></div></div>
          <div className="floating-note note-top"><span className="note-icon"><ChartNoAxesCombined size={18}/></span><span><b>Data-led</b><small>Business thinking</small></span></div>
          <div className="floating-note note-bottom"><span className="note-icon"><Code2 size={18}/></span><span><b>Tech foundation</b><small>Engineering mindset</small></span></div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line"></span><span>PORTFOLIO / 2026</span></div>
      </section>

      <section className="ticker"><div>DATA ANALYSIS <i>✳</i> BUSINESS INTELLIGENCE <i>✳</i> TECHNOLOGY <i>✳</i> CONTINUOUS LEARNING <i>✳</i> DATA ANALYSIS <i>✳</i> BUSINESS INTELLIGENCE <i>✳</i></div></section>

      <section className="section about" id="about"><div className="container about-layout">
        <Reveal><Heading eyebrow="01 / ABOUT ME" title="A technical mind with a" accent="business lens."/></Reveal>
        <Reveal delay={.12} className="about-copy"><p className="large-copy">I’m interested in the space where data, technology and business decisions meet.</p><p>My journey started with a B.Tech in Computer Science and Engineering, followed by professional experience at NEC Corporation. I’m currently pursuing an MBA in Business Analytics at Lovely Professional University, where I’m developing my understanding of analytics, business strategy and data-driven decision-making.</p><p>Outside the classroom, I explore datasets, build practical projects and write about technology and databases. I value clear thinking, curiosity and learning by doing.</p><a className="inline-link" href="https://dev.to/achyut_08" target="_blank" rel="noreferrer">Explore my technical writing <ArrowUpRight size={16}/></a></Reveal>
      </div>
      <div className="container quick-facts"><div><span>EDUCATION</span><b>MBA · Business Analytics</b></div><div><span>FOUNDATION</span><b>B.Tech · Computer Science</b></div><div><span>EXPERIENCE</span><b>NEC · DevOps / Engineering</b></div><div><span>INTEREST</span><b>Data & Business Insights</b></div></div></section>

      <section className="section experience" id="experience"><div className="container"><Reveal><Heading eyebrow="02 / EXPERIENCE" title="Where technology became" accent="hands-on."/></Reveal><div className="experience-list">{experience.map((item,i)=><Reveal key={item.company} delay={i*.08} className="experience-item"><div className="experience-date"><span>0{i+1}</span><small>{item.period}</small></div><div className="experience-detail"><h3>{item.role}</h3><h4>{item.company}</h4><p>{item.description}</p><ul>{item.bullets.map(b=><li key={b}>{b}</li>)}</ul></div></Reveal>)}</div></div></section>

      <section className="section projects" id="projects"><div className="container"><Reveal><div className="projects-intro"><Heading eyebrow="03 / SELECTED WORK" title="Projects built through" accent="curiosity."/><p>A mix of academic analytics, database exploration, business projects and engineering workflows. Each project is a chance to learn by doing.</p></div></Reveal>
        <div className="project-grid">{visibleProjects.map((p,i)=><Reveal key={p.number} delay={(i%2)*.08} className={'project-card '+(p.featured?'featured':'')}><div className="project-card-top"><span>{p.number} / PROJECT</span><span className="project-category">{p.category}</span></div><div className="project-symbol">{p.category.includes('DEVOPS')?<Terminal/>:p.category.includes('DATABASE')?<Database/>:p.category.includes('MARKETING')?<Layers/>:<ChartNoAxesCombined/>}</div><h3>{p.title}</h3><p className="project-description">{p.description}</p><ul className="project-highlights">{p.highlights.map(x=><li key={x}>{x}</li>)}</ul><div className="project-footer"><div className="chip-row">{p.stack.map(t=><span key={t}>{t}</span>)}</div>{p.link?<a href={p.link} target="_blank" rel="noreferrer" aria-label={p.linkLabel}><ArrowUpRight size={19}/></a>:<span className="project-type">{p.linkLabel}</span>}</div></Reveal>)}</div>
        <div className="center-action"><button className="button button-outline" onClick={()=>setShowAll(!showAll)}>{showAll?'Show featured projects':'View all projects'} <ArrowRight size={16}/></button></div>
      </div></section>

      <section className="section skills" id="skills"><div className="container"><Reveal><Heading eyebrow="04 / MY TOOLKIT" title="Tools I use to" accent="turn ideas into action."/></Reveal><div className="skill-grid">{skills.map((s,i)=><Reveal key={s.title} delay={i*.06} className="skill-card"><div className="skill-card-head"><span>0{i+1}</span><s.icon size={23}/></div><h3>{s.title}</h3><div className="skill-tags">{s.items.map(x=><span key={x}>{x}</span>)}</div></Reveal>)}</div></div></section>

      <section className="section education" id="education"><div className="container education-layout"><Reveal><Heading eyebrow="05 / EDUCATION" title="Learning is part of" accent="the process."/></Reveal><div className="education-cards"><Reveal className="education-card"><div className="education-icon"><GraduationCap/></div><div><span>2025 — PRESENT</span><h3>MBA · Business Analytics</h3><p>Lovely Professional University</p><small>Business analytics, statistics, data interpretation and decision-making</small></div></Reveal><Reveal delay={.1} className="education-card"><div className="education-icon"><GraduationCap/></div><div><span>2019 — 2023</span><h3>B.Tech · Computer Science & Engineering</h3><p>Pranveer Singh Institute of Technology, Kanpur</p><small>Computer science fundamentals, programming and databases</small></div></Reveal></div></div></section>

      <section className="section credentials" id="certifications"><div className="container"><Reveal><div className="credentials-heading"><Heading eyebrow="06 / CONTINUOUS LEARNING" title="Learning beyond" accent="the curriculum."/></div></Reveal><div className="certificate-grid">{certificates.map((c,i)=><Reveal key={c.name} delay={(i%3)*.05} className="certificate-card"><a className="certificate-preview" href={c.file} target="_blank" rel="noreferrer"><img src={c.preview} alt={c.name}/><span>VIEW CERTIFICATE <ArrowUpRight size={14}/></span></a><div className="certificate-info"><span>{c.issuer} · {c.date}</span><h3>{c.name}</h3><a href={c.file} target="_blank" rel="noreferrer">Open certificate <ExternalLink size={13}/></a></div></Reveal>)}</div><p className="credentials-note">Selected credentials shown. Additional EY learning certificates are available in the repository.</p></div></section>

      <section className="section writing"><div className="container writing-layout"><div><span className="eyebrow">07 / TECHNICAL WRITING</span><h2>Sharing what<br/>I <em>learn.</em></h2></div><div><p>I enjoy breaking down technical topics into clear, practical explanations. My writing covers programming, databases and developer-focused concepts.</p><a className="button button-primary" href="https://dev.to/achyut_08" target="_blank" rel="noreferrer">Read my articles <ArrowUpRight size={17}/></a></div></div></section>

      <section className="contact" id="contact"><div className="container contact-layout"><div className="contact-copy"><span className="eyebrow">08 / GET IN TOUCH</span><h2>Have a good<br/>question? <em>Let's talk.</em></h2><p>I'm open to connecting about Data Analyst and Business Analyst opportunities, analytics projects, technology and collaboration.</p><div className="contact-links"><a href="mailto:tripathiachyut2002@gmail.com"><Mail size={17}/> tripathiachyut2002@gmail.com</a><a href="https://github.com/Achyut970" target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a><a href="https://dev.to/achyut_08" target="_blank" rel="noreferrer"><FileText size={17}/> Technical writing <ArrowUpRight size={13}/></a></div></div>
        <form className="contact-form" onSubmit={send}><div className="form-heading"><span>LET'S START A CONVERSATION</span><Send size={18}/></div><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Name"/></label><label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label><label>How can I help?<textarea required rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Write your message..."/></label><button type="submit" className="button button-primary">Send a message <ArrowUpRight size={17}/></button><small>This opens your email application with your message prepared.</small></form>
      </div></section>
    </main>
    <footer className="footer"><div className="container footer-inner"><a className="wordmark" href="#home">achyut<span>.</span></a><p>Designed with purpose. Built with curiosity.</p><span>© {new Date().getFullYear()} ACHYUT TRIPATHI</span><button onClick={()=>go('home')}>BACK TO TOP ↑</button></div></footer>
  </>;
}
createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
