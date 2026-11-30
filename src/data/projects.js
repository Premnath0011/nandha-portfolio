
export const categories = [
  'All Work',
  'Cinematic',
  'Color Grading',
  'Motion Graphics',
  'Promotional',
  '3D / Animation',
  'Wedding'
];

export const projects = [
  {
    id: 'smooth',
    portrait: true,
    art: 'timeline',
    highlights: [
      'Beat-synced cuts and seamless transitions',
      'Vertical 9:16 framing made for Reels & Shorts',
      'Speed ramps that keep the flow unbroken'
    ],
    title: 'Smooth & Simple Edit',
    category: 'Cinematic',
    tag: 'TRANSITIONS / FLOW',
    description:
      'A clean, rhythm-led edit built around smooth movement, seamless transitions and a polished visual flow.',
    file: 'https://res.cloudinary.com/zxjkip9x/video/upload/v1796069098/Smooth_and_simple_transition_edit.mp4',
    software: 'CapCut · Alight Motion'
  },

  {
    id: 'grade',
    title: 'Color Grading',
    category: 'Color Grading',
    tag: 'COLOR / MOOD',
    description:
      'A tonal study balancing contrast, color and atmosphere to give footage a distinctive cinematic mood.',
    file: 'https://res.cloudinary.com/zxjkip9x/video/upload/v1796068857/color_grading.mp4',
    software: 'DaVinci Resolve'
  },

  {
    id: 'wedding',
    title: 'Wedding Match Cut Edit',
    category: 'Wedding',
    tag: 'WEDDING / MATCH CUT',
    description:
      'An emotional sequence using match cuts, timing and visual continuity to make moments flow together.',
    file: 'https://res.cloudinary.com/zxjkip9x/video/upload/v1796068908/color_grading_wedding_match_edit.mp4',
    software: 'Premiere Pro · CapCut'
  },

  {
    id: 'motion',
    portrait: true,
    art: 'keyframes',
    highlights: [
      'Keyframed graphics layered over live footage',
      'Currency, arrows and text animated with ease curves',
      'Built for hook-first, scroll-stopping storytelling'
    ],
    title: 'Motion Graphics & VFX',
    category: 'Motion Graphics',
    tag: 'MOTION / VFX',
    description:
      'Motion-driven visual details, effects and graphic elements layered to bring energy and depth to a shot.',
    file: 'https://res.cloudinary.com/zxjkip9x/video/upload/v1796069140/Motion_Graphics_Visual_Effects.mp4',
    software: 'After Effects · Alight Motion'
  },

  {
    id: 'brand',
    portrait: true,
    art: 'phone',
    highlights: [
      'Hook in the first 2 seconds',
      'Brand colors and typography kept consistent',
      'Clear message, crisp call-to-action'
    ],
    title: 'Brand Promotional Edit',
    category: 'Promotional',
    tag: 'BRAND / PROMOTION',
    description:
      'A brand-focused edit designed to grab attention, highlight the subject and keep the message memorable.',
    file: 'https://res.cloudinary.com/zxjkip9x/video/upload/v1796068604/Brand_promotinal_edit.mp4',
    software: 'Premiere Pro · CapCut'
  },

  {
    id: 'food',
    portrait: true,
    art: 'phone',
    highlights: [
      'Close-up texture and detail shots',
      'Warm color grade for appetite appeal',
      'Rhythm-matched cuts to the beat'
    ],
    title: 'Food & Product Promo',
    category: 'Promotional',
    tag: 'FOOD / PRODUCT',
    description:
      'Product details, texture and atmosphere shaped into a short promotional visual with appetite appeal.',
    file: 'https://res.cloudinary.com/zxjkip9x/video/upload/v1796068897/Food_and_Product_Promotional_Edit.mp4',
    software: 'CapCut · Premiere Pro'
  },

  {
    id: 'self',
    title: 'Self Fancy Edit',
    category: 'Cinematic',
    tag: 'PERSONAL / CREATIVE',
    description:
      'A personal edit exploring style, pace, visual effects and creative experimentation.',
    file: 'https://res.cloudinary.com/zxjkip9x/video/upload/v1796069124/Self_fancy_edit.mp4',
    software: 'Alight Motion'
  },

  {
    id: 'character',
    title: 'Cinematic Character Edit',
    category: 'Cinematic',
    tag: 'CHARACTER / STORY',
    description:
      'Character-focused visuals brought together through music, atmosphere, pacing and cinematic treatment.',
    file: 'https://res.cloudinary.com/zxjkip9x/video/upload/v1796068731/Cinematic_Character_Edits.mp4',
    software: 'Premiere Pro · After Effects'
  },

  {
    id: 'timemap',
    title: 'Time Remap + 3D Motion',
    category: '3D / Animation',
    tag: 'TIME REMAP / 3D',
    description:
      'Speed changes and dimensional motion combine to create a dynamic, high-impact sequence.',
    file: 'https://res.cloudinary.com/zxjkip9x/video/upload/v1796069083/Time_remap_3DMotion_Design_Animation.mp4',
    software: 'After Effects · Alight Motion'
  },

  {
    id: 'celebrate',
    title: 'Celebration Edit — 10K',
    category: 'Cinematic',
    tag: 'MILESTONE / CELEBRATION',
    description:
      'A milestone celebration edit with energetic pacing, visual accents and a celebratory mood.',
    file: 'https://res.cloudinary.com/zxjkip9x/video/upload/v1796068719/Celebration_edit_for_10k.mp4',
    software: 'Alight Motion · CapCut'
  },

  {
    id: 'camera',
    title: '3D Camera Edit',
    category: '3D / Animation',
    tag: 'CAMERA / DEPTH',
    description:
      'Camera movement, depth and perspective techniques designed to add dimension to the original footage.',
    file: 'https://res.cloudinary.com/zxjkip9x/video/upload/v1796068460/3d_camera_edit.mp4',
    software: 'After Effects'
  },

  {
    id: 'object',
    title: '3D Object Edit',
    category: '3D / Animation',
    tag: '3D OBJECT / COMPOSITING',
    description:
      'A visual experiment integrating 3D objects into footage for a more immersive and playful composition.',
    file: 'https://res.cloudinary.com/zxjkip9x/video/upload/v1796068538/3d_object_edit.mp4',
    software: 'After Effects · 3D tools'
  }
];

export const sectionOrder = [
  'Cinematic',
  'Color Grading',
  'Motion Graphics',
  'Promotional',
  '3D / Animation',
  'Wedding'
];

export const categoryInfo = {
  Cinematic: {
    title: 'Cinematic',
    blurb:
      'Story, mood and rhythm. Edits where music, pacing and transitions do the talking.'
  },

  'Color Grading': {
    title: 'Color Grading',
    blurb:
      'Contrast, tone and atmosphere. The same footage, a completely different feeling.'
  },

  'Motion Graphics': {
    title: 'Motion Graphics',
    blurb:
      'Graphic elements and visual effects layered in to add energy and depth.'
  },

  Promotional: {
    title: 'Promotional',
    blurb:
      'Brand and product edits made to catch attention and keep the message memorable.'
  },

  '3D / Animation': {
    title: '3D & Animation',
    blurb:
      'Time remaps, 3D cameras and objects blended into real footage.'
  },

  Wedding: {
    title: 'Wedding',
    blurb:
      'Match cuts and emotional flow for moments worth keeping.'
  }
};
