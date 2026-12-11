"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Play, Instagram, Facebook, Youtube, MapPin, Mail, Phone, Send } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const photo = (id, width = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
const arts = [
  { title: "Kathakali", type: "Dance · Drama", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Kathakali_IMG_0281_by_Joseph_Lazer.JPG/1280px-Kathakali_IMG_0281_by_Joseph_Lazer.JPG", alt: "Kathakali performer in green makeup, ornate headgear and layered costume" },
  { title: "Thullal", type: "Poetic Theatre", image: "https://www.keralatourism.org/images/homecontentimage/desktop/Ottan-thullal.jpg", alt: "Ottan Thullal performer in the traditional Kerala costume and painted makeup" },
  { title: "Kutiyattam", type: "Sanskrit Theatre", image: "https://upload.wikimedia.org/wikipedia/commons/c/c0/A_Kutiyattam_scene_performed_at_Irinjalakuda_Thrissur_district_Kerala.jpg", alt: "Kutiyattam performers in traditional temple theatre costume and makeup" },
  { title: "Chenda", type: "Percussion", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Chenda_melam_performers.JPG/1280px-Chenda_melam_performers.JPG", alt: "Kerala chenda artists playing in a traditional ensemble" },
  { title: "Maddalam", type: "Percussion", image: "https://kalamandalam.edu.in/wp-content/uploads/2024/05/MADDALAM.jpg", alt: "Kerala Kalamandalam students practising on traditional maddalam drums" },
  { title: "Mridangam", type: "Percussion", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Mannargudi_Easwaran_plays_Mridangam.jpg/960px-Mannargudi_Easwaran_plays_Mridangam.jpg", alt: "Carnatic percussion artist playing the traditional mridangam" },
  { title: "Mohiniyattam", type: "Classical Dance", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Mohiniyattam5.JPG/1280px-Mohiniyattam5.JPG", alt: "Mohiniyattam dancer in Kerala's white and gold costume performing a classical pose" },
  { title: "Bharatanatyam", type: "Classical Dance", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Bharatanatyam_is_a_major_form_of_Indian_classical_dance_that_originated_in_the_state_of_Tamil_Nadu.jpg/1280px-Bharatanatyam_is_a_major_form_of_Indian_classical_dance_that_originated_in_the_state_of_Tamil_Nadu.jpg", alt: "Bharatanatyam dancer in traditional costume performing a classical pose" },
  { title: "Kuchipudi", type: "Classical Dance", image: "https://upload.wikimedia.org/wikipedia/commons/6/63/Kuchipudi_dance_performance_by_Guru_Raja%2C_Radha_and_Kaushalya_Reddy%27s_disciples_at_Youth_Festival_2012_IMG_4682_09.jpg", alt: "Kuchipudi dancer in traditional silk costume performing with expressive hand gestures" },
  { title: "Carnatic Music", type: "Vocal & Instrumental", image: "https://upload.wikimedia.org/wikipedia/commons/7/7d/A_Carnatic_Music_Concert_by_Parassala_Ponnammal_and_group.jpg", alt: "Carnatic vocal concert with traditional musicians, violin and mridangam" },
  { title: "Kathakali Music", type: "Vocal & Instrumental", image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Kathakali%20(24176636192).jpg?width=1200", alt: "Kathakali stage performance with traditional musicians accompanying the costumed artist" },
];
const courses = ["Art High School", "Plus One & Plus Two", "Degree Courses", "PG Programmes", "Ph.D.", "Short-Term Courses"];
const announcements = [
  "MPA 2025 Batch — First Semester Result",
  "MPA 2024 Batch — Re-appearance First Semester Result",
  "MPA 2025 Batch — Second Semester Notification, Nov–Dec 2026",
  "MPA 2026 Batch — Time Table",
];
const alumni = [
  ["Kalamandalam Gopi", "Kathakali Artist", "A celebrated Kathakali performer, known for his expressive pacha roles.", "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Kalamandalam_Gopi_-_Nalacharitham_Second_Day.jpg/960px-Kalamandalam_Gopi_-_Nalacharitham_Second_Day.jpg", "Kalamandalam Gopi performing as Nala in Kathakali"],
  ["Kalamandalam Sivan Namboothiri", "Kutiyattam Artist", "A distinguished Kutiyattam performer who helped broaden the practice of this classical theatre form.", "https://webfiles.amrita.edu/2019/03/qnmo5OF2-kalamandalam-2.jpg", "Kutiyattam performance"],
  ["Kalamandalam Kshemavathy", "Mohiniyattam Artist", "An influential Mohiniyattam dancer and teacher from Kerala.", photo("photo-1504609813442-a8924e83f76e"), "Classical dance performance"],
  ["Kalamandalam Eeswaranunni", "Mizhavu Artist", "A noted Mizhavu percussionist associated with Kutiyattam and Chakyarkoothu.", photo("photo-1511192336575-5a79af67a629"), "Traditional percussion performance"],
];
const campus = [
  ["Academic campus", photo("photo-1562774053-701939374585"), "Academic buildings"], ["Classical performances", "https://webfiles.amrita.edu/2019/03/qnmo5OF2-kalamandalam-2.jpg", "Kerala classical performance"],
  ["Library & research", photo("photo-1507842217343-583bb7270b66"), "Library shelves"], ["Student life", photo("photo-1523240795612-9a054b0db644"), "Students together"],
  ["Cultural programmes", "https://tripxl.com/blog/wp-content/uploads/2024/08/Kerala-Kalamandalam-1.jpg", "Kerala Kalamandalam cultural programme"], ["Visit Cheruthuruthy", photo("photo-1518005020951-eccb494ad742"), "Campus architecture"],
];

function RegistrationPopup() {
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const modal = useRef(null);
  useEffect(() => {
    try {
      if (localStorage.getItem("kk-registration-complete")) return;
    } catch {
      // Keep the registration prompt available when storage is disabled.
    }
    const timer = window.setTimeout(() => setVisible(true), 30000);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (!visible) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (!reduceMotion) gsap.fromTo(".registration-card", { y: 26, opacity: 0, scale: .97 }, { y: 0, opacity: 1, scale: 1, duration: .55, ease: "power3.out" });
    }, modal);
    document.body.style.overflow = "hidden";
    modal.current?.querySelector("input")?.focus();
    const onKeyDown = (event) => { if (event.key === "Escape") setVisible(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => { window.removeEventListener("keydown", onKeyDown); ctx.revert(); document.body.style.overflow = ""; };
  }, [visible]);
  const close = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return setVisible(false);
    gsap.to(".registration-card", { y: 15, opacity: 0, duration: .2, onComplete: () => setVisible(false) });
  };
  const submit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    if (name.length < 2 || !/[\p{L}]/u.test(name)) return setError("Please enter your name.");
    if (!/^\+?[0-9\s().-]{8,18}$/.test(phone) || phone.replace(/\D/g, "").length < 8) return setError("Please enter a valid phone number.");
    setError("");
    const subject = encodeURIComponent("Registration interest from website");
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}`);
    window.location.href = `mailto:info@kalamandalam.ac.in?subject=${subject}&body=${body}`;
    setSent(true);
    try { localStorage.setItem("kk-registration-complete", "true"); } catch {
      // Registration still works when storage is disabled.
    }
    window.setTimeout(() => setVisible(false), 900);
  };
  if (!visible) return null;
  return <div className="registration-overlay" ref={modal} role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) close(); }}>
    <form className="registration-card" onSubmit={submit} noValidate aria-labelledby="registration-title" role="dialog" aria-modal="true">
      <button className="registration-close" type="button" onClick={close} aria-label="Close"><X size={19}/></button>
      <h2 id="registration-title">Plan your visit</h2>
      <p>Leave your contact details to ask about visiting Kerala Kalamandalam.</p>
      <label className="sr-only" htmlFor="reg-name">Name</label><input id="reg-name" name="name" placeholder="Name" autoComplete="name" minLength={2} maxLength={100} required />
      <label className="sr-only" htmlFor="reg-phone">Phone number</label><input id="reg-phone" name="phone" placeholder="Phone number" type="tel" autoComplete="tel" inputMode="tel" maxLength={18} required />
      {error && <p className="form-error" role="alert">{error}</p>}
      {sent && <p role="status">Your email app should open with your details. Send the email to complete your enquiry.</p>}
      <button className="button button-gold registration-submit" type="submit" disabled={sent}>{sent ? "Email prepared" : "Continue by email"}<ArrowRight size={15}/></button>
    </form>
  </div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeImage, setActiveImage] = useState(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (!reduceMotion) {
        gsap.from(".nav", { y: -24, opacity: 0, duration: .8, ease: "power3.out" });
        gsap.from(".hero-kicker, .hero-title, .hero-subtitle, .hero-actions", { y: 30, opacity: 0, duration: 1, stagger: .15, ease: "power3.out", delay: .2 });
        gsap.fromTo(".hero-image", { scale: 1.12 }, { scale: 1.02, duration: 2.2, ease: "power2.out" });
        gsap.utils.toArray("[data-reveal]").forEach(el => gsap.fromTo(el, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 87%", once: true } }));
        gsap.utils.toArray(".art-card, .course-card, .feature-card, .campus-card, .alumni-card").forEach((el, i) => gsap.fromTo(el, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: .65, delay: (i % 4) * .08, scrollTrigger: { trigger: el, start: "top 91%", once: true } }));
        gsap.to(".hero-image", { yPercent: 9, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
        gsap.utils.toArray(".stat-number").forEach(el => { const end = Number(el.dataset.value); gsap.fromTo(el, { innerText: 0 }, { innerText: end, duration: 1.6, snap: { innerText: 1 }, ease: "power1.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }); });
      }
    });
    return () => { window.removeEventListener("scroll", onScroll); ctx.revert(); };
  }, []);
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setActiveImage(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const closeMenu = () => setMenuOpen(false);
  const links = [["Home", "#home"], ["About", "#about"], ["Departments", "#departments"], ["Courses", "#courses"], ["Gallery", "#gallery"], ["News", "#journal"], ["Contact", "#contact"]];
  return <>
    <header className={`nav ${scrolled ? "nav-scrolled" : ""}`}>
      <a className="brand" href="#home" onClick={closeMenu} aria-label="Kerala Kalamandalam home"><Image className="brand-logo" src="/images/kerala-kalamandalam-logo.svg" width={720} height={180} alt="Kerala Kalamandalam — The Living Heritage of Kerala’s Performing Arts" priority unoptimized /></a>
      <nav id="main-navigation" className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">{links.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}<a className="nav-visit" href="#contact" onClick={closeMenu}>Plan a visit <ArrowUpRight size={14}/></a></nav>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="main-navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    <main>
      <section className="hero" id="home"><div className="hero-image"/><div className="hero-shade"/><div className="hero-content"><p className="eyebrow hero-kicker"><span className="eyebrow-line"/> EST. 1930 &nbsp;·&nbsp; CHERUTHURUTHY, KERALA</p><h1 className="hero-title">KERALA<br/><em>KALAMANDALAM</em></h1><div className="hero-bottom"><p className="hero-subtitle">The Living Heritage of<br/>Kerala’s Performing Arts.</p><div className="hero-actions"><a className="button button-gold" href="#departments">Explore the arts <ArrowRight size={16}/></a><a className="button button-glass" href="#about"><Play size={14} fill="currentColor"/> Discover our story</a></div></div></div><div className="hero-index">10°45′ N &nbsp; 76°17′ E <span>·</span> CHERUTHURUTHY</div><a className="scroll-cue" href="#about"><span>SCROLL TO DISCOVER</span><ArrowDown size={14}/></a><div className="hero-side">A tradition in motion — since 1930</div></section>
      <section className="news-strip" id="journal" aria-label="Latest news and announcements"><div className="news-title"><span className="live-dot"/> LATEST NEWS</div><div className="news-track">{announcements.map(item=><a href="https://kalamandalam.ac.in/examination/" target="_blank" rel="noreferrer" key={item}>{item} <ArrowUpRight size={14}/></a>)}</div><a className="news-all" href="https://kalamandalam.ac.in/examination/" target="_blank" rel="noreferrer">VIEW ALL <ArrowRight size={14}/></a></section>
      <section className="intro section-pad" id="about"><div className="section-label" data-reveal><span>01 / OUR INSTITUTION</span><i/></div><div className="intro-grid"><h2 data-reveal>Where ancient<br/>arts <em>live on.</em></h2><div className="intro-copy" data-reveal><p className="intro-lede">Some traditions are too important to be left in the past.</p><p>Founded by poet Vallathol Narayana Menon, Kerala Kalamandalam is a home for Kerala’s classical performing arts — where students learn, practise and carry a remarkable cultural legacy forward.</p><a className="text-link" href="#why">Discover Kalamandalam <ArrowUpRight size={15}/></a></div></div><div className="intro-stat-row" data-reveal><div><strong>1930</strong><span>A vision brought to life</span></div><div><strong>11</strong><span>Departments represented</span></div><div><strong>∞</strong><span>Stories yet to be told</span></div></div></section>
      <section className="why section-pad" id="why"><div className="section-label" data-reveal><span>02 / WHY KALAMANDALAM</span><i/></div><div className="why-grid">{[["01", "Rich Cultural Heritage", "A dedicated space for the practice and preservation of Kerala’s classical arts."], ["02", "Academic Excellence", "Structured learning rooted in rigorous practice and guidance from experienced teachers."], ["03", "Knowledge Resources", "A campus culture that brings artistic practice, study and research together."], ["04", "Global Recognition", "A living cultural institution sharing Kerala’s art traditions with audiences near and far."]].map(([n,t,d])=><article className="feature-card" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><ArrowUpRight size={17}/></article>)}</div></section>
      <section className="arts-section section-pad" id="departments"><div className="section-label" data-reveal><span>03 / DEPARTMENTS & ART FORMS</span><i/><span className="label-note">A legacy, expressed in many ways</span></div><div className="arts-heading" data-reveal><h2>Many forms.<br/><em>One soul.</em></h2><p>Discover expressive worlds shaped and safeguarded within the campus.</p></div><div className="arts-grid">{arts.map(({title,type,image,alt},i)=><a className="art-card" href="#courses" key={title}><div className="art-image"><Image className="art-photo" src={image} alt={alt} fill sizes="(max-width: 720px) 90vw, (max-width: 1050px) 42vw, 19vw"/><span className="art-no">{String(i+1).padStart(2,"0")}</span><span className="art-arrow"><ArrowUpRight size={18}/></span><span className="art-explore">EXPLORE DEPARTMENT</span></div><div className="art-meta"><div><span>{type}</span><h3>{title}</h3></div><span className="art-discover">DISCOVER</span></div></a>)}</div></section>
      <section className="quote-section"><div className="quote-image"/><div className="quote-overlay"/><div className="quote-content" data-reveal><span className="quote-mark">“</span><blockquote>Art is not merely<br/>performed. It is <em>become.</em></blockquote><p>THE KALAMANDALAM WAY</p></div><div className="quote-caption">A moment between movement and meaning</div></section>
      <section className="learning section-pad" id="courses"><div className="section-label" data-reveal><span>04 / LEARN & BELONG</span><i/></div><div className="learning-grid"><div data-reveal><h2>Learn from<br/>the <em>masters.</em></h2></div><div className="learning-copy" data-reveal><p className="intro-lede">A lifetime of practice begins with a single step.</p><p>Training brings together artistic discipline, tradition and the study of each form. For current eligibility and admissions details, please contact the institution.</p><a className="button button-dark" href="#contact">Ask about admissions <ArrowRight size={16}/></a></div></div><div className="course-grid">{courses.map((course,i)=><a className="course-card" href="#contact" key={course}><span>0{i+1}</span><h3>{course}</h3><ArrowUpRight size={18}/></a>)}</div><div className="learning-bottom"><span>GURUKULA · PRACTICE · PERFORMANCE</span><span>CHERUTHURUTHY, KERALA</span></div></section>
      <section className="campus section-pad" id="campus"><div className="section-label" data-reveal><span>05 / CAMPUS EXPERIENCE</span><i/><span className="label-note">A place to learn, listen and witness</span></div><div className="campus-grid">{campus.map(([name,image,alt],i)=><a href="#contact" className={`campus-card campus-${i+1}`} key={name}><Image src={image} alt={alt} fill sizes="(max-width: 720px) 45vw, 30vw" loading="lazy"/><span>{name}</span><ArrowUpRight size={18}/></a>)}</div></section>
      <section className="statistics section-pad"><div className="section-label" data-reveal><span>06 / A LIVING LEGACY</span><i/></div><div className="stats-grid">{[[600,"Students"],[100,"Faculty members"],[20,"Academic programmes"],[90,"Years of excellence"],[40,"International collaborations"]].map(([value,label])=><div className="stat-box" key={label}><strong><span className="stat-number" data-value={value}>0</span>+</strong><span>{label}</span></div>)}</div></section>
      <section className="alumni section-pad"><div className="section-label" data-reveal><span>07 / ARTISTS & LEGACY</span><i/><span className="label-note">The art forms carry the story forward</span></div><div className="alumni-intro" data-reveal><h2>Tradition lives<br/>through <em>people.</em></h2><p>Kerala Kalamandalam has nurtured generations of artists whose work continues to enrich Kerala’s classical performing arts.</p></div><div className="alumni-grid">{alumni.map(([name,tag,description,image,alt])=><article className="alumni-card" key={name}><Image src={image} alt={alt} width={800} height={700} sizes="(max-width: 720px) 45vw, 22vw" loading="lazy"/><span>{tag}</span><h3>{name}</h3><p>{description}</p></article>)}</div></section>
      <section className="gallery section-pad" id="gallery"><div className="section-label" data-reveal><span>08 / MOMENTS IN MOTION</span><i/><span className="label-note">The colours, gestures and spaces of tradition</span></div><div className="gallery-grid">{[arts[0].image, campus[1][1], arts[6].image, campus[4][1], arts[2].image, campus[0][1]].map((image,i)=><button className={`gallery-image gallery-${i+1}`} key={image+i} onClick={()=>setActiveImage(image)} aria-label={`Open gallery image ${i+1}`}><Image src={image} alt="" fill sizes="(max-width: 720px) 55vw, 35vw" loading="lazy"/></button>)}</div></section>
      <section className="contact" id="contact"><div className="contact-pattern"/><div className="contact-inner" data-reveal><p className="eyebrow"><span className="eyebrow-line"/> COME CLOSER</p><h2>Witness a tradition<br/><em>in the making.</em></h2><p>Visit Kerala Kalamandalam in Cheruthuruthy and experience the arts where they live.</p><div className="contact-details"><a href="https://maps.google.com/?q=Kerala+Kalamandalam+Vallathol+Nagar" target="_blank" rel="noreferrer"><MapPin size={16}/> Vallathol Nagar, Cheruthuruthy P.O., Thrissur, Kerala – 679531</a><a href="tel:+914884262418"><Phone size={16}/> +91 4884 262418</a><a href="mailto:info@kalamandalam.ac.in"><Mail size={16}/> info@kalamandalam.ac.in</a></div><form className="contact-form" onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);const subject=encodeURIComponent(`Website enquiry from ${d.get("name")}`);const body=encodeURIComponent(`Name: ${d.get("name")}\nEmail: ${d.get("email")}\n\n${d.get("message")}`);window.location.href=`mailto:info@kalamandalam.ac.in?subject=${subject}&body=${body}`;}}><input name="name" placeholder="Your name" aria-label="Your name" minLength={2} maxLength={100} required/><input name="email" type="email" placeholder="Email address" aria-label="Email address" required/><textarea name="message" placeholder="How can we help?" aria-label="Message" maxLength={2000} required/><button className="button button-gold" type="submit">Send an enquiry <Send size={14}/></button></form><p className="contact-note">Submitting opens your email app; no message is stored on this website.</p></div><div className="map-placeholder"><MapPin size={24}/><span>CHERUTHURUTHY · KERALA</span><a href="https://maps.google.com/?q=Kerala+Kalamandalam+Vallathol+Nagar" target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={14}/></a></div></section>
    </main>
    <footer className="footer"><a className="brand footer-brand" href="#home" aria-label="Kerala Kalamandalam home"><Image className="brand-logo" src="/images/kerala-kalamandalam-logo.svg" width={720} height={180} alt="Kerala Kalamandalam — The Living Heritage of Kerala’s Performing Arts" loading="lazy" unoptimized /></a><p>A home for the living arts of Kerala.</p><div className="footer-column"><b>EXPLORE</b><div className="footer-links">{links.map(([label,href])=><a href={href} key={label}>{label}</a>)}</div></div><div className="footer-column"><b>ACADEMICS</b><div className="footer-links"><a href="#courses">Programmes</a><a href="#departments">Departments</a><a href="#campus">Campus</a></div></div><div className="footer-social"><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram/></a><a href="https://www.facebook.com/" aria-label="Facebook"><Facebook/></a><a href="https://www.youtube.com/" aria-label="YouTube"><Youtube/></a></div><span className="copyright">© 2026 KERALA KALAMANDALAM</span></footer>
    {activeImage && <div className="lightbox" onClick={()=>setActiveImage(null)} role="dialog" aria-modal="true" aria-label="Gallery image"><button onClick={()=>setActiveImage(null)} aria-label="Close image"><X/></button><Image src={activeImage} alt="Kerala performing arts" width={1600} height={1200} sizes="90vw"/></div>}
    <RegistrationPopup/>
  </>;
}
