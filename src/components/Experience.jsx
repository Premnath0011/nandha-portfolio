import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Smartphone, Film, Palette, WandSparkles, ShoppingBag, Heart, Instagram } from 'lucide-react';

const services = [
  { icon: Smartphone, title: 'Short-form & Reels', text: 'Hook-first edits built for Instagram, Shorts and TikTok, with pacing that holds attention to the last frame.' },
  { icon: Film, title: 'Cinematic Edits', text: 'Story, mood, music and rhythm working together so the edit feels like a scene, not a slideshow.' },
  { icon: Palette, title: 'Color Grading', text: 'Consistent, atmospheric grades that make everyday footage look like it belongs on a bigger screen.' },
  { icon: WandSparkles, title: 'Motion Graphics & VFX', text: 'Animated text, effects and graphic elements layered in to add energy, depth and polish.' },
  { icon: ShoppingBag, title: 'Brand & Product Promos', text: 'Clean, attention-grabbing promos that put your product front and center and keep the message memorable.' },
  { icon: Heart, title: 'Wedding & Event Films', text: 'Match cuts and emotional flow that turn a once-in-a-lifetime day into something you will rewatch for years.' },
];
const steps = [
  { n: '01', title: 'Share your idea', text: 'Send your raw clips with a short brief: references, mood, platform and goal.' },
  { n: '02', title: 'First cut', text: 'A rough edit with structure, pacing and music locked in so you can see the direction early.' },
  { n: '03', title: 'Polish', text: 'Color, motion, sound and effects refined, with your feedback built into every round.' },
  { n: '04', title: 'Delivery', text: 'Final export in the right format and resolution for wherever it will be posted.' },
];
const marquee = ['REELS', 'CINEMATIC', 'COLOR GRADING', 'MOTION GRAPHICS', 'VFX', 'PROMOS', 'WEDDING FILMS', 'TRANSITIONS', '3D CAMERA'];

export default function Experience({ instagram }) {
  const fade = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' }, transition: { duration: 0.6 } };
  return (
    <section className="exp-section" id="experience">
      <div className="exp-marquee" aria-hidden="true">
        <div className="exp-marquee-track">
          {[...marquee, ...marquee, ...marquee].map((t, i) => <span key={i}>{t}<b>✳</b></span>)}
        </div>
      </div>

      <div className="exp-inner">
        <div className="section-heading">
          <div><p className="eyebrow">04 / EXPERIENCE</p><h2>Your footage deserves<br /><em>a next-level edit.</em></h2></div>
          <p className="section-intro">Four years of cutting, grading and animating, always with one goal: make people stop scrolling and keep watching.</p>
        </div>

        <motion.div className="exp-lead" {...fade}>
          <p className="exp-big">Good footage gets watched. A great edit gets remembered, shared and watched again.</p>
          <div className="exp-lead-text">
            <p>The difference lives in the details: the cut that lands exactly on the beat, the transition you never notice, the color that sets the mood before a single word is spoken. That is the level of care I bring to every timeline.</p>
            <p>Whether you are a creator ready to grow, a brand launching a product, or a couple preserving a once-in-a-lifetime day, I will shape your raw clips into a story people stay for.</p>
          </div>
        </motion.div>

        <div className="exp-services">
          {services.map(({ icon: Icon, title, text }, i) => (
            <motion.div key={title} className="exp-card" {...fade} transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}>
              <span className="exp-icon"><Icon size={22} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.div>
          ))}
        </div>

        <div className="exp-process">
          <p className="eyebrow">HOW WE WORK TOGETHER</p>
          <div className="exp-steps">
            {steps.map((s, i) => (
              <motion.div key={s.n} className="exp-step" {...fade} transition={{ duration: 0.55, delay: i * 0.08 }}>
                <span className="exp-step-n">{s.n}</span>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div className="exp-cta" {...fade}>
          <div className="exp-cta-glow" />
          <div className="exp-cta-copy">
            <p className="eyebrow">READY WHEN YOU ARE</p>
            <h3>Ready to take your edits to the next level?</h3>
            <p>Don't let great footage sit on a hard drive. Tell me about your project and let's turn it into something people can't scroll past. Contact me today and let's start creating.</p>
          </div>
          <div className="exp-cta-actions">
            <a href="#contact" className="mag-btn">Contact me now <ArrowUpRight size={17} /></a>
            <a href={instagram} target="_blank" rel="noreferrer" className="text-link"><Instagram size={17} /> Or DM on Instagram <ArrowUpRight size={14} /></a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
