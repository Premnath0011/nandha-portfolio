import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Instagram, Play, ArrowUpRight, ChevronLeft, ChevronRight, Users, Clapperboard, Sparkles } from 'lucide-react';
import { reels } from '../data/reels';

/* Turn a pasted link into something we can embed */
function parseReel(entry) {
  const url = (typeof entry === 'string' ? entry : entry?.url || '').trim();
  const title = typeof entry === 'string' ? '' : entry?.title || '';
  let m = url.match(/instagram\.com\/(?:[\w.]+\/)?(reels?|p|tv)\/([\w-]+)/i);
  if (m) {
    const type = m[1].toLowerCase().startsWith('reel') ? 'reel' : m[1].toLowerCase();
    return { kind: 'ig', id: m[2], url, title, permalink: `https://www.instagram.com/${type}/${m[2]}/`, src: `https://www.instagram.com/${type}/${m[2]}/embed` };
  }
  m = url.match(/(?:youtube\.com\/(?:shorts\/|watch\?v=|embed\/)|youtu\.be\/)([\w-]{11})/i);
  if (m) {
    return { kind: 'yt', id: m[1], url, title, src: `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0&playsinline=1`, thumb: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg` };
  }
  return null;
}

/* Loads Instagram's official embed script once and resolves with window.instgrm */
let igPromise;
function loadInstagram() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.instgrm) return Promise.resolve(window.instgrm);
  if (!igPromise) {
    igPromise = new Promise((resolve) => {
      const tag = document.createElement('script');
      tag.async = true;
      tag.src = 'https://www.instagram.com/embed.js';
      tag.onload = () => resolve(window.instgrm || null);
      tag.onerror = () => resolve(null);
      document.body.appendChild(tag);
    });
  }
  return igPromise;
}

/* The blockquote is created outside React's tree, because Instagram's script
   replaces it with an iframe and React must not try to remove the old node. */
function InstagramEmbed({ url }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    el.classList.remove('ig-failed');
    const bq = document.createElement('blockquote');
    bq.className = 'instagram-media';
    bq.setAttribute('data-instgrm-permalink', url);
    bq.setAttribute('data-instgrm-version', '14');
    const link = document.createElement('a');
    link.href = url; link.target = '_blank'; link.rel = 'noreferrer';
    link.textContent = 'View this reel on Instagram';
    bq.appendChild(link);
    el.innerHTML = '';
    el.appendChild(bq);

    let timer;
    loadInstagram().then((ig) => {
      if (ig && ig.Embeds && ig.Embeds.process) ig.Embeds.process();
      timer = setTimeout(() => { if (el && !el.querySelector('iframe')) el.classList.add('ig-failed'); }, 9000);
    });
    return () => { clearTimeout(timer); el.innerHTML = ''; };
  }, [url]);
  return <div className="ig-embed" ref={ref} />;
}

function ReelCard({ reel, index }) {
  const num = String(index + 1).padStart(2, '0');
  return (
    <motion.div
      className={`reel-card ${reel.kind}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: Math.min(index, 3) * 0.08 }}
    >
      <div className="reel-frame">
        {reel.kind === 'ig' ? (
          <InstagramEmbed url={reel.permalink} />
        ) : (
          <iframe
            src={reel.src}
            title={reel.title || `Reel ${num}`}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            scrolling="no"
          />
        )}
      </div>
      <div className="reel-caption">
        <span>{reel.title || `Reel ${num}`}</span>
        <a href={reel.url} target="_blank" rel="noreferrer" aria-label="Open original post"><ArrowUpRight size={15} /></a>
      </div>
    </motion.div>
  );
}

function PlaceholderCard({ index, href }) {
  const num = String(index + 1).padStart(2, '0');
  return (
    <a className="reel-card ig placeholder" href={href} target="_blank" rel="noreferrer">
      <div className="reel-frame">
        <div className="reel-facade">
          <span className="reel-glow" />
          <span className="reel-num">{num}</span>
          <span className="reel-platform"><Instagram size={15} /> INSTAGRAM REEL</span>
          <span className="reel-play"><Clapperboard size={22} /></span>
          <span className="reel-bars" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6].map((b) => <i key={b} style={{ animationDelay: `${b * 0.12}s` }} />)}</span>
          <span className="reel-tap">COMING SOON</span>
        </div>
      </div>
      <div className="reel-caption"><span>Watch on Instagram</span><ArrowUpRight size={15} /></div>
    </a>
  );
}

export default function SocialSection({ instagram }) {
  const trackRef = useRef(null);
  const parsed = reels.map(parseReel).filter(Boolean);
  const scrollBy = (dir) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.7), behavior: 'smooth' });
  };
  return (
    <section className="social-section" id="reels">
      <div className="social-glow" />
      <div className="social-top">
        <motion.div className="profile-orb" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <span className="orb-ring r1" /><span className="orb-ring r2" />
          <img src="/insta-profile.jpg" alt="BN7 Instagram profile" />
          <a className="orb-badge" href={instagram} target="_blank" rel="noreferrer" aria-label="Open Instagram"><Instagram size={18} /></a>
        </motion.div>
        <div className="social-copy">
          <p className="eyebrow">02 / SOCIAL PRESENCE</p>
          <h2>40K+ people.<br /><em>One creative universe.</em></h2>
          <p className="social-text">My edits have found a home with a growing community of 40,000+ on Instagram. Follow the experiments, trends and work in progress, then watch the latest reels right here.</p>
          <div className="social-chips">
            <span><Users size={14} /> 40K+ COMMUNITY</span>
            <span><Clapperboard size={14} /> DAILY EXPERIMENTS</span>
            <span><Sparkles size={14} /> NEW EDITS WEEKLY</span>
          </div>
          <a href={instagram} target="_blank" rel="noreferrer" className="reel-link">Follow @bn7fx <ArrowUpRight /></a>
        </div>
      </div>

      <div className="reels-head">
        <div><p className="eyebrow">LATEST REELS</p><h3>Watch the edits in action</h3></div>
        <div className="reel-nav">
          <button type="button" onClick={() => scrollBy(-1)} aria-label="Previous reels"><ChevronLeft size={18} /></button>
          <button type="button" onClick={() => scrollBy(1)} aria-label="Next reels"><ChevronRight size={18} /></button>
        </div>
      </div>
      <div className="reel-track" ref={trackRef}>
        {parsed.length
          ? parsed.map((r, i) => <ReelCard key={r.id + i} reel={r} index={i} />)
          : [0, 1, 2, 3].map((i) => <PlaceholderCard key={i} index={i} href={instagram} />)}
      </div>
    </section>
  );
}