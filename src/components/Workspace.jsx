import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';

/* Every image inside src/assets/images/ is picked up automatically.
   Add a caption for a photo by adding its file name below. Photos
   without a caption entry still show, with a generic label. */
const imageAssets = import.meta.glob('../assets/images/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const captions = {
  'after-effects-timeline.jpg': { tag: 'AFTER EFFECTS', title: 'Time remaps & keyframes' },
  'after-effects-text-animation.jpg': { tag: 'AFTER EFFECTS', title: 'Text & layered compositions' },
  'editing-setup.jpg': { tag: 'PREMIERE PRO', title: 'Shaping the story on the timeline' },
  // original upload names
  'img3.jpeg': { tag: 'AFTER EFFECTS', title: 'Time remaps & keyframes' },
  'img1.jpeg': { tag: 'AFTER EFFECTS', title: 'Text & layered compositions' },
  'img2.jpeg': { tag: 'PREMIERE PRO', title: 'Shaping the story on the timeline' },
};
const order = ['after-effects-timeline.jpg','after-effects-text-animation.jpg','editing-setup.jpg','img3.jpeg','img1.jpeg','img2.jpeg'];

const gallery = Object.entries(imageAssets)
  .map(([path, src]) => {
    const file = path.split('/').pop();
    const c = captions[file] || { tag: 'BEHIND THE SCENES', title: 'Work in progress' };
    return { file, src, ...c };
  })
  .sort((a, b) => {
    const ia = order.indexOf(a.file), ib = order.indexOf(b.file);
    if (ia === -1 && ib === -1) return a.file.localeCompare(b.file);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });

export default function Workspace() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (active === null) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setActive(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active]);

  if (!gallery.length) return null;

  return (
    <div className="ws" aria-label="Behind the scenes">
      <div className="ws-label">
        <p className="eyebrow">BEHIND THE SCENES</p>
        <span>WHERE THE EDITS COME TO LIFE</span>
      </div>

      <div className="ws-grid">
        {gallery.map((g, i) => (
          <motion.button
            type="button"
            key={g.file}
            className="ws-item"
            onClick={() => setActive(i)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
            aria-label={`Open photo: ${g.title}`}
          >
            <img src={g.src} alt={g.title} loading="lazy" />
            <span className="ws-shade" />
            <span className="ws-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="ws-zoom"><Maximize2 size={15} /></span>
            <span className="ws-meta"><small>{g.tag}</small><b>{g.title}</b></span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && gallery[active] && (
          <motion.div
            className="ws-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
          >
            <button type="button" className="ws-close" aria-label="Close" onClick={() => setActive(null)}><X size={20} /></button>
            <motion.figure initial={{ scale: 0.94, y: 12 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96 }} onClick={(e) => e.stopPropagation()}>
              <img src={gallery[active].src} alt={gallery[active].title} />
              <figcaption><small>{gallery[active].tag}</small> {gallery[active].title}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}