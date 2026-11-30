import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import {
  ArrowDown,
  ArrowUpRight,
  Play,
  Instagram,
  Mail,
  Menu,
  Clapperboard,
  Sparkles,
  Camera,
  WandSparkles,
  MonitorPlay,
} from "lucide-react";
import { projects, sectionOrder, categoryInfo } from "./data/projects";
import EditorArt from "./components/EditorArt";
import SocialSection from "./components/Reels";
import Experience from "./components/Experience";
import Workspace from "./components/Workspace";
import ContactSection from "./components/ContactForm";

const videoAssets = {
  ...import.meta.glob("./assets/*.mp4", {
    eager: true,
    query: "?url",
    import: "default",
  }),
  ...import.meta.glob("./assets/*.MP4", {
    eager: true,
    query: "?url",
    import: "default",
  }),
};

const getVideoUrl = (project) => {
  // Load Cloudinary URLs directly
  if (
    project.file &&
    (project.file.startsWith("https://") || project.file.startsWith("http://"))
  ) {
    return project.file;
  }

  // Fall back to matching local assets by filename
  return (
    Object.entries(videoAssets).find(([path]) => path.endsWith("/" + project.file))?.[1] ||
    ""
  );
};

gsap.registerPlugin(ScrollTrigger);
const artByCategory = {
  Cinematic: "timeline",
  Promotional: "phone",
  "Motion Graphics": "keyframes",
  "3D / Animation": "cube",
  Wedding: "timeline",
  "Color Grading": "timeline",
};
const socials = {
  instagram: "https://instagram.com/bn7fx",
  email: "nandhababu27@gmail.com",
};
const software = [
  {
    name: "After Effects",
    logo: new URL("./assets/tools/after-effects.png", import.meta.url).href,
    short: "Ae",
    color: "#a855f7",
    desc: "Motion design & visual effects",
  },
  {
    name: "Premiere Pro",
    logo: new URL("./assets/tools/premiere-pro.png", import.meta.url).href,
    short: "Pr",
    color: "#6366f1",
    desc: "Video editing & storytelling",
  },
  {
    name: "DaVinci Resolve",
    logo: new URL("./assets/tools/davinci-resolve.png", import.meta.url).href,
    short: "DaVinci",
    color: "#22d3ee",
    desc: "Color grading & finishing",
  },
  {
    name: "Alight Motion",
    logo: new URL("./assets/tools/alight-motion.png", import.meta.url).href,
    short: "AM",
    color: "#ec4899",
    desc: "Mobile motion graphics",
  },
  {
    name: "CapCut",
    logo: new URL("./assets/tools/capcut.png", import.meta.url).href,
    short: "CC",
    color: "#e5e7eb",
    desc: "Short-form creative editing",
  },
  {
    name: "AI Tools",
    short: "AI",
    color: "#84cc16",
    desc: "Enhancement & creative workflow",
  },
];
function MagneticButton({ children, href = "#work", outline = false }) {
  return (
    <a className={`mag-btn ${outline ? "outline" : ""}`} href={href}>
      {children}
      <ArrowUpRight size={17} />
    </a>
  );
}
function ProjectCard({ project, index }) {
  const videoUrl = getVideoUrl(project);
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [ratio, setRatio] = useState(project.portrait ? 9 / 16 : 16 / 10);
  const isPortrait = ratio < 1;
  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video || !videoUrl) return;
    if (video.paused) {
      video
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  };
  const handleMetadata = (e) => {
    const v = e.currentTarget;
    if (v.videoWidth && v.videoHeight) setRatio(v.videoWidth / v.videoHeight);
  };
  const handleEnded = () => setPlaying(false);
  return (
    <motion.article
      layout
      className={`project-card ${isPortrait ? "portrait" : ""} ${playing ? "is-playing" : ""}`}
      style={{ "--ratio": ratio }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.08 }}
      onClick={togglePlayback}
    >
      <div
        className="project-media"
        style={isPortrait ? undefined : { aspectRatio: ratio }}
      >
        {videoUrl ? (
          <video
            ref={videoRef}
            className="card-frame"
            src={videoUrl}
            preload="metadata"
            muted
            playsInline
            loop
            controls={playing}
            onLoadedMetadata={handleMetadata}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={handleEnded}
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <div className="video-empty">
            <span>VIDEO NOT FOUND</span>
            <small>{project.file}</small>
          </div>
        )}
        {!playing && videoUrl && (
          <button
            className="inline-play"
            type="button"
            aria-label={`Play ${project.title}`}
            onClick={(e) => {
              e.stopPropagation();
              togglePlayback();
            }}
          >
            <Play size={18} fill="currentColor" />
          </button>
        )}
        <div className={`media-overlay ${playing ? "is-hidden" : ""}`} />
        <span className="project-number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      {isPortrait ? (
        <aside className="portrait-side" onClick={(e) => e.stopPropagation()}>
          <div className="portrait-top">
            <p className="eyebrow">{project.tag}</p>
            <h3>{project.title}</h3>
            <p className="portrait-desc">{project.description}</p>
          </div>
          {project.highlights && (
            <ul className="portrait-points">
              {project.highlights.map((h, i) => (
                <li key={h}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {h}
                </li>
              ))}
            </ul>
          )}
          <div className="portrait-art">
            <EditorArt
              variant={project.art || artByCategory[project.category]}
            />
          </div>
          <div className="portrait-foot">
            <span className="project-category">{project.category}</span>
            {project.software.split(" · ").map((t) => (
              <span className="soft-chip" key={t}>
                {t}
              </span>
            ))}
            <span className="portrait-format">9:16 VERTICAL</span>
          </div>
        </aside>
      ) : (
        <div className="project-meta">
          <div>
            <p className="eyebrow">{project.tag}</p>
            <h3>{project.title}</h3>
          </div>
          <span className="project-category">{project.category}</span>
        </div>
      )}
    </motion.article>
  );
}
function CategorySection({ cat, items, n }) {
  const info = categoryInfo[cat];
  return (
    <section className="cat-section" id={"cat-" + n}>
      <div className="cat-head">
        <span className="cat-num">{String(n).padStart(2, "0")}</span>
        <div>
          <h3>{info.title}</h3>
          <p>{info.blurb}</p>
        </div>
        <span className="cat-count">
          {items.length} {items.length > 1 ? "VIDEOS" : "VIDEO"}
        </span>
      </div>
      <div className={`cat-grid ${items.length === 1 ? "solo" : ""}`}>
        {items.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const heroRef = useRef(null);
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const ticker = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      gsap.from(".hero-kicker", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        delay: 0.15,
      });
      gsap.from(".hero-title-line", {
        yPercent: 110,
        opacity: 0,
        stagger: 0.12,
        duration: 1.05,
        ease: "power4.out",
        delay: 0.25,
      });
      gsap.from(".hero-description,.hero-actions,.hero-stats", {
        opacity: 0,
        y: 20,
        stagger: 0.12,
        duration: 0.8,
        delay: 0.75,
      });
      gsap.from(".hero-portrait", {
        opacity: 0,
        scale: 0.94,
        duration: 1.1,
        ease: "power3.out",
        delay: 0.2,
      });
      gsap.utils
        .toArray(".section-heading")
        .forEach((el) =>
          gsap.from(el, {
            opacity: 0,
            y: 35,
            duration: 0.8,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }),
        );
    }, heroRef);
    return () => {
      ctx.revert();
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, []);
  const groups = sectionOrder
    .map((c) => ({ cat: c, items: projects.filter((p) => p.category === c) }))
    .filter((g) => g.items.length);
  return (
    <div className="app-shell" ref={heroRef}>
      <div className="noise" />
      <header className="navbar">
        <a href="#home" className="brand">
          <img
            className="brand-logo"
            src="/bn7-logo.png"
            alt="BN7 logo"
          />
          <span className="brand-label">
            VISUAL
            <br />
            STORYTELLER
          </span>
        </a>
        <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
          <a href="#work" onClick={() => setMobileOpen(false)}>
            Work
          </a>
          <a href="#reels" onClick={() => setMobileOpen(false)}>
            Reels
          </a>
          <a href="#about" onClick={() => setMobileOpen(false)}>
            About
          </a>
          <a href="#experience" onClick={() => setMobileOpen(false)}>
            Experience
          </a>
          <a href="#skills" onClick={() => setMobileOpen(false)}>
            Tools
          </a>
        </nav>
        <a className="nav-contact" href="#contact">
          Let's talk <ArrowUpRight size={16} />
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <Menu />
        </button>
      </header>
      <main id="home">
        <section className="hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">
                <span className="live-dot" /> AVAILABLE FOR CREATIVE PROJECTS{" "}
                <span className="kicker-year">/ 2026</span>
              </p>
              <h1>
                <span className="hero-title-line">Frames that</span>
                <span className="hero-title-line">
                  feel <em>something.</em>
                </span>
              </h1>
              <p className="hero-description">
                I edit moments into motion — crafting cinematic visuals, sharp
                transitions and stories that stay with you.
              </p>
              <div className="hero-actions">
                <MagneticButton href="#work">Explore my work</MagneticButton>
                <a
                  className="text-link"
                  href={socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Instagram size={17} /> Instagram <ArrowUpRight size={14} />
                </a>
              </div>
              <div className="hero-stats">
                <div>
                  <strong>
                    4<span>+</span>
                  </strong>
                  <small>YEARS CREATING</small>
                </div>
                <div>
                  <strong>
                    40K<span>+</span>
                  </strong>
                  <small>INSTAGRAM COMMUNITY</small>
                </div>
                <div>
                  <strong>12</strong>
                  <small>SELECTED PROJECTS</small>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="portrait-halo" />
              <div className="portrait-frame">
                <img
                  className="hero-portrait"
                  src="/images/nandha-portrait.png"
                  alt="Nandha Babu"
                />
              </div>
              {/* <div className="floating-software ae-float">
                <div className="soft-icon ae">Ae</div>
                <div>
                  <b>After Effects</b>
                  <small>MOTION / VFX</small>
                </div>
              </div>
              <div className="floating-software pr-float">
                <div className="soft-icon pr">Pr</div>
                <div>
                  <b>Premiere Pro</b>
                  <small>EDIT / STORY</small>
                </div>
              </div> */}
              <div className="floating-note">
                <span className="note-star">✳</span>
                <span>
                  EDIT · CREATE
                  <br />
                  INSPIRE
                </span>
              </div>
              <div className="visual-index">01 / CREATIVE ARCHIVE</div>
            </div>
          </div>
          <div className="hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <a href="#work" className="scroll-arrow">
              <ArrowDown size={17} />
            </a>
            <span className="hero-bottom-right">
              VIDEO EDITOR & MOTION CREATOR
            </span>
          </div>
        </section>
        <section className="work-section section-pad" id="work">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / SELECTED WORKS</p>
              <h2>
                Made to <em>move.</em>
              </h2>
            </div>
            <p className="section-intro">
              A collection of experiments, stories and visual moments. Every
              frame has a reason.
            </p>
          </div>
          <div className="cat-jump">
            {groups.map((g, i) => (
              <a key={g.cat} href={"#cat-" + (i + 1)}>
                {categoryInfo[g.cat].title}
                <span>{g.items.length}</span>
              </a>
            ))}
          </div>
          {groups.map((g, i) => (
            <CategorySection
              key={g.cat}
              cat={g.cat}
              items={g.items}
              n={i + 1}
            />
          ))}
          <div className="work-footer">
            <span>{projects.length} PROJECTS</span>
            <span>
              SELECT A VIDEO TO PLAY INLINE <ArrowUpRight size={14} />
            </span>
          </div>
        </section>
        <SocialSection instagram={socials.instagram} />
        <section className="about-section section-pad" id="about">
          <div className="section-heading">
            <div>
              <p className="eyebrow">03 / THE PERSON BEHIND THE FRAME</p>
              <h2>
                Not just edits.
                <br />
                <em>Experiences.</em>
              </h2>
            </div>
          </div>
          <div className="about-grid">
            <div className="about-photo">
              <img
                src="/images/nandha-portrait.png"
                alt="Nandha Babu portrait"
              />
              <div className="about-photo-caption">
                NANDHA BABU <span>VIDEO EDITOR</span>
              </div>
            </div>
            <div className="about-text">
              <p className="about-lead">
                Hey, I'm Nandha — a video editor and visual storyteller who
                loves turning ordinary footage into something worth watching
                twice.
              </p>
              <p>
                Over the last four years, I've explored mobile and desktop
                editing, motion design, color, rhythm and the little details
                that make a visual feel alive. I'm always learning,
                experimenting and pushing the next edit further.
              </p>
              <p>
                From short-form social content to cinematic experiments, I bring
                curiosity and intention to every timeline.
              </p>
              <div className="about-quick">
                <div>
                  <strong>4 Years</strong>
                  <small>EDITING JOURNEY</small>
                </div>
                <div>
                  <strong>40,000+</strong>
                  <small>COMMUNITY</small>
                </div>
                <div>
                  <strong>Curious</strong>
                  <small>BY DEFAULT</small>
                </div>
              </div>
            </div>
          </div>
          <Workspace />
        </section>
        <Experience instagram={socials.instagram} />
        <section className="skills-section section-pad" id="skills">
          <div className="section-heading">
            <div>
              <p className="eyebrow">05 / MY CREATIVE TOOLKIT</p>
              <h2>
                Tools of the <em>trade.</em>
              </h2>
            </div>
            <p className="section-intro">
              Software is just the instrument. The idea is what makes it sing.
            </p>
          </div>
          <div className="software-grid">
            {software.map((s, i) => (
              <motion.div
                className="software-card"
                key={s.name}
                whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }}
                transition={{ type: "spring", stiffness: 250, damping: 18 }}
              >
                <div
                  className="software-symbol"
                  style={{ "--software-color": s.color }}
                >
                  {s.logo ? (
                    <img className="software-logo" src={s.logo} alt={`${s.name} logo`} />
                  ) : (
                    s.short
                  )}
                </div>
                <div className="software-info">
                  <h3>{s.name}</h3>
                  <p>{s.desc}</p>
                </div>
                <ArrowUpRight className="software-arrow" size={18} />
              </motion.div>
            ))}
          </div>
        </section>
        <ContactSection socials={socials} />
      </main>
      <footer className="footer">
        <a className="brand" href="#home">
          <img
            className="brand-logo"
            src="/bn7-logo.png"
            alt="BN7 logo"
          />
          <span className="brand-label">
            VISUAL
            <br />
            STORYTELLER
          </span>
        </a>
        <p>© 2026 NANDHA BABU. MADE WITH INTENTION.</p>
        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>
      </footer>
    </div>
  );
}
export default App;
