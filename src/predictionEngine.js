// HairstylePredict Prediction Engine
// Based on style patterns, lifestyle compatibility, and Nigerian hair culture context

const HAIRSTYLE_DATA = {
  knotless: {
    name: 'Knotless Braids',
    baseCompatibility: 80,
    maintenanceLevel: 'medium',
    attentionLevel: 'balanced',
    durability: 'high',
    climateResistance: 'high',
    installTime: 'long',
  },
  box_braids: {
    name: 'Box Braids',
    baseCompatibility: 78,
    maintenanceLevel: 'medium',
    attentionLevel: 'balanced',
    durability: 'high',
    climateResistance: 'high',
    installTime: 'long',
  },
  frontal: {
    name: 'Frontal / Closure Wig',
    baseCompatibility: 75,
    maintenanceLevel: 'high',
    attentionLevel: 'bold',
    durability: 'medium',
    climateResistance: 'medium',
    installTime: 'medium',
  },
  glueless_wig: {
    name: 'Glueless Wig',
    baseCompatibility: 82,
    maintenanceLevel: 'low',
    attentionLevel: 'balanced',
    durability: 'medium',
    climateResistance: 'medium',
    installTime: 'short',
  },
  silk_press: {
    name: 'Silk Press',
    baseCompatibility: 70,
    maintenanceLevel: 'high',
    attentionLevel: 'subtle',
    durability: 'low',
    climateResistance: 'low',
    installTime: 'medium',
  },
  twists: {
    name: 'Twists / Locs',
    baseCompatibility: 80,
    maintenanceLevel: 'medium',
    attentionLevel: 'balanced',
    durability: 'high',
    climateResistance: 'high',
    installTime: 'medium',
  },
  cornrows: {
    name: 'Cornrows / Natural Styles',
    baseCompatibility: 85,
    maintenanceLevel: 'low',
    attentionLevel: 'subtle',
    durability: 'medium',
    climateResistance: 'high',
    installTime: 'medium',
  },
};

// Face shape compatibility modifiers
const FACE_SHAPE_MODIFIERS = {
  oval: {
    knotless: 5,
    box_braids: 5,
    frontal: 8,
    glueless_wig: 5,
    silk_press: 8,
    twists: 5,
    cornrows: 5,
  },
  round: {
    knotless: 3,
    box_braids: 2,
    frontal: 5,
    glueless_wig: 4,
    silk_press: 6,
    twists: 4,
    cornrows: 2,
  },
  square: {
    knotless: 4,
    box_braids: 4,
    frontal: 6,
    glueless_wig: 5,
    silk_press: 5,
    twists: 5,
    cornrows: 3,
  },
  heart: {
    knotless: 4,
    box_braids: 3,
    frontal: 7,
    glueless_wig: 5,
    silk_press: 7,
    twists: 4,
    cornrows: 3,
  },
  unsure: {
    knotless: 2,
    box_braids: 2,
    frontal: 3,
    glueless_wig: 3,
    silk_press: 3,
    twists: 2,
    cornrows: 2,
  },
};

// Forehead size considerations for styles that frame the face
const FOREHEAD_MODIFIERS = {
  small: {
    frontal: 5,
    glueless_wig: 4,
    silk_press: 3,
    knotless: 2,
    box_braids: 2,
    twists: 1,
    cornrows: -2,
  },
  medium: {
    frontal: 3,
    glueless_wig: 3,
    silk_press: 3,
    knotless: 2,
    box_braids: 2,
    twists: 2,
    cornrows: 2,
  },
  prominent: {
    frontal: 8,
    glueless_wig: 6,
    silk_press: 2,
    knotless: 3,
    box_braids: 3,
    twists: 2,
    cornrows: -3,
  },
  unsure: {
    frontal: 2,
    glueless_wig: 2,
    silk_press: 1,
    knotless: 1,
    box_braids: 1,
    twists: 1,
    cornrows: 0,
  },
};

// Lifestyle compatibility
const LIFESTYLE_MODIFIERS = {
  busy: {
    knotless: 5,
    box_braids: 5,
    frontal: -5,
    glueless_wig: 3,
    silk_press: -10,
    twists: 5,
    cornrows: 8,
  },
  office: {
    knotless: 3,
    box_braids: 2,
    frontal: 5,
    glueless_wig: 5,
    silk_press: 5,
    twists: 3,
    cornrows: 3,
  },
  indoors: {
    knotless: 2,
    box_braids: 2,
    frontal: 8,
    glueless_wig: 5,
    silk_press: 8,
    twists: 2,
    cornrows: 2,
  },
  active: {
    knotless: 5,
    box_braids: 4,
    frontal: -8,
    glueless_wig: -3,
    silk_press: -12,
    twists: 6,
    cornrows: 10,
  },
};

// Attention preference alignment
const ATTENTION_MODIFIERS = {
  subtle: {
    knotless: 3,
    box_braids: 2,
    frontal: -5,
    glueless_wig: 2,
    silk_press: 5,
    twists: 3,
    cornrows: 5,
  },
  balanced: {
    knotless: 3,
    box_braids: 3,
    frontal: 3,
    glueless_wig: 3,
    silk_press: 3,
    twists: 3,
    cornrows: 3,
  },
  neutral: {
    knotless: 2,
    box_braids: 2,
    frontal: 5,
    glueless_wig: 3,
    silk_press: 2,
    twists: 2,
    cornrows: 2,
  },
  bold: {
    knotless: 0,
    box_braids: 2,
    frontal: 8,
    glueless_wig: 5,
    silk_press: -2,
    twists: 3,
    cornrows: -2,
  },
};

// Maintenance tolerance alignment
const MAINTENANCE_ALIGNMENT = {
  low: { low: 10, medium: 0, high: -10 },
  medium: { low: 3, medium: 8, high: -3 },
  high: { low: 0, medium: 3, high: 8 },
};

function getMaintenanceScore(userTolerance, styleLevel) {
  return MAINTENANCE_ALIGNMENT[userTolerance]?.[styleLevel] || 0;
}

// Generate reasons why style works
function generateWhyItWorks(answers, hairstyleData, score) {
  const reasons = [];
  const style = answers.hairstyle;

  // Face shape based reasons
  if (answers.faceShape !== 'unsure') {
    const faceBonus = FACE_SHAPE_MODIFIERS[answers.faceShape][style];
    if (faceBonus >= 5) {
      const faceDescriptions = {
        oval: 'Your oval face shape works beautifully with most hairstyles, giving you flexibility in how this style frames your features.',
        round: 'This style can add vertical length and dimension, complementing your round face shape nicely.',
        square: 'The style softens angular features while highlighting your strong bone structure.',
        heart: 'This style balances your features, drawing attention to your eyes and cheekbones.',
      };
      if (faceDescriptions[answers.faceShape]) {
        reasons.push(faceDescriptions[answers.faceShape]);
      }
    }
  }

  // Lifestyle alignment
  const lifestyleBonus = LIFESTYLE_MODIFIERS[answers.lifestyle][style];
  if (lifestyleBonus >= 3) {
    const lifestyleReasons = {
      busy: 'This style fits well with a busy lifestyle — it holds up under daily movement without constant attention.',
      office: 'A polished choice for a professional environment that still allows personal expression.',
      indoors: 'Perfect for maintaining without exposure to harsh outdoor conditions.',
      active: 'Durable enough to handle physical activity without falling apart.',
    };
    if (lifestyleReasons[answers.lifestyle]) {
      reasons.push(lifestyleReasons[answers.lifestyle]);
    }
  }

  // Forehead consideration for frontals and wigs
  if (['frontal', 'glueless_wig'].includes(style) && answers.foreheadSize === 'prominent') {
    reasons.push('This style offers excellent coverage and framing, which many women with prominent foreheads find flattering.');
  }

  // Default positive reason if none generated
  if (reasons.length === 0) {
    const defaults = {
      knotless: 'Knotless braids are versatile and work well across different face shapes and lifestyles.',
      box_braids: 'A timeless protective style that offers durability and styling flexibility.',
      frontal: 'Frontals provide a natural-looking hairline with excellent coverage and styling options.',
      glueless_wig: 'The convenience of quick installation with a natural appearance makes this accessible for many.',
      silk_press: 'Showcases your natural hair texture while providing a sleek, polished look.',
      twists: 'A protective style that celebrates natural texture while being low-manipulation.',
      cornrows: 'Clean, classic, and deeply rooted in cultural tradition while being practical.',
    };
    reasons.push(defaults[style]);
  }

  return reasons.slice(0, 2);
}

// Generate potential challenges
function generateChallenges(answers, hairstyleData) {
  const challenges = [];
  const style = answers.hairstyle;
  const data = hairstyleData;

  // Maintenance mismatch
  if (answers.maintenance === 'low' && data.maintenanceLevel === 'high') {
    challenges.push('This style requires regular upkeep that may feel demanding given your maintenance preferences.');
  }

  // Lifestyle conflicts
  if (answers.lifestyle === 'active' && ['frontal', 'silk_press'].includes(style)) {
    challenges.push('Physical activity and sweat can significantly reduce how long this style lasts and looks fresh.');
  }

  if (answers.lifestyle === 'busy' && data.installTime === 'long') {
    challenges.push('The installation time is significant, which may be challenging to fit into a busy schedule.');
  }

  // Climate considerations
  if (style === 'silk_press') {
    challenges.push('Humidity and moisture can cause reversion quickly, which is something to consider in Nigerian weather.');
  }

  if (style === 'frontal' && answers.lifestyle !== 'indoors') {
    challenges.push('Frontals require careful handling to maintain the hairline, especially when frequently outdoors.');
  }

  // Attention mismatch
  if (answers.attention === 'subtle' && data.attentionLevel === 'bold') {
    challenges.push('This style tends to draw attention, which may feel like more than you prefer.');
  }

  // Default challenges by style
  if (challenges.length === 0) {
    const defaultChallenges = {
      knotless: 'Initial installation can take several hours, so plan accordingly.',
      box_braids: 'Weight from longer lengths can cause tension — communicate with your stylist about comfort.',
      frontal: 'Achieving a truly natural look depends heavily on installation skill and proper maintenance.',
      glueless_wig: 'Securing without glue may require trial and error to find what works for your head shape.',
      silk_press: 'Any humidity exposure can quickly undo the straightening effect.',
      twists: 'Frizz may develop over time, especially in humid conditions.',
      cornrows: 'Tight braiding can cause tension; ensure your stylist prioritizes scalp comfort.',
    };
    challenges.push(defaultChallenges[style]);
  }

  return challenges[0];
}

// Generate adjustment recommendations
function generateRecommendation(answers, hairstyleData, score) {
  const style = answers.hairstyle;
  const recommendations = [];

  // Score-based recommendations
  if (score < 65) {
    const alternatives = {
      silk_press: 'Consider a protective style like knotless braids that offers similar versatility with better durability for your lifestyle.',
      frontal: 'A glueless wig might give you similar coverage with easier maintenance and removal.',
      box_braids: 'Knotless braids offer similar aesthetics with less tension on your edges.',
    };
    if (alternatives[style]) {
      return alternatives[style];
    }
  }

  // Lifestyle-based tweaks
  if (answers.lifestyle === 'active' && ['knotless', 'box_braids'].includes(style)) {
    recommendations.push('Opt for medium length rather than waist-length to reduce weight during physical activity.');
  }

  if (answers.lifestyle === 'busy' && ['frontal', 'glueless_wig'].includes(style)) {
    recommendations.push('Choose a ready-to-wear unit over a customized one to reduce styling time.');
  }

  // Forehead considerations
  if (answers.foreheadSize === 'prominent' && style === 'cornrows') {
    recommendations.push('Ask for styles with feed-in braids at the front or decorative partings to frame your face.');
  }

  if (answers.foreheadSize === 'small' && ['frontal', 'glueless_wig'].includes(style)) {
    recommendations.push('Avoid styles with heavy, straight-across bangs that may overwhelm your features.');
  }

  // Face shape specific
  if (answers.faceShape === 'round' && ['knotless', 'box_braids'].includes(style)) {
    recommendations.push('Side partings or length past your shoulders can add visual length to your face shape.');
  }

  // Maintenance considerations
  if (answers.maintenance === 'low' && ['knotless', 'box_braids'].includes(style)) {
    recommendations.push('Ask your stylist about faux locs or pre-looped hair options that reduce frizz and maintenance.');
  }

  // Default recommendations
  if (recommendations.length === 0) {
    const defaults = {
      knotless: 'Start with a medium length if this is your first time — you can always go longer next time.',
      box_braids: 'Discuss with your stylist about using lighter hair extensions to reduce weight and tension.',
      frontal: 'Invest in a good wig cap and edge control routine to protect your natural hairline.',
      glueless_wig: 'Keep a satin or silk scarf handy for protecting your wig when not in use.',
      silk_press: 'Plan your install around your calendar — avoid doing it right before events in humid seasons.',
      twists: 'Consider medium-sized twists for easier maintenance and a more defined look.',
      cornrows: 'Add personal flair through creative partings or decorative beads without compromising style longevity.',
    };
    return defaults[style];
  }

  return recommendations[0];
}

// Determine label based on score
function getScoreLabel(score) {
  if (score >= 80) return { label: 'Great Fit', color: 'green' };
  if (score >= 70) return { label: 'Good Fit', color: 'blue' };
  if (score >= 55) return { label: 'Mixed Fit', color: 'amber' };
  return { label: 'High Maintenance Risk', color: 'red' };
}

// Main prediction function
export function generatePrediction(answers) {
  const hairstyleData = HAIRSTYLE_DATA[answers.hairstyle];

  // Calculate base score
  let score = hairstyleData.baseCompatibility;

  // Apply modifiers
  score += FACE_SHAPE_MODIFIERS[answers.faceShape]?.[answers.hairstyle] || 0;
  score += FOREHEAD_MODIFIERS[answers.foreheadSize]?.[answers.hairstyle] || 0;
  score += LIFESTYLE_MODIFIERS[answers.lifestyle]?.[answers.hairstyle] || 0;
  score += ATTENTION_MODIFIERS[answers.attention]?.[answers.hairstyle] || 0;
  score += getMaintenanceScore(answers.maintenance, hairstyleData.maintenanceLevel);

  // Normalize score to 0-100 range
  score = Math.max(35, Math.min(98, score));

  // Generate score range for display (adds realism)
  const variance = Math.floor(Math.random() * 6) + 5; // 5-10% variance
  const lowScore = Math.max(35, score - variance);
  const highScore = Math.min(98, score + variance);

  const scoreInfo = getScoreLabel(score);

  return {
    styleName: hairstyleData.name,
    score,
    scoreRange: `${lowScore}%–${highScore}%`,
    label: scoreInfo.label,
    labelColor: scoreInfo.color,
    whyItWorks: generateWhyItWorks(answers, hairstyleData, score),
    challenge: generateChallenges(answers, hairstyleData),
    recommendation: generateRecommendation(answers, hairstyleData, score),
    confidenceNote: 'Remember: these insights are based on common patterns, not fixed rules. Your personal comfort and confidence are what truly matter.',
    disclaimer: 'This prediction is based on common style patterns and lived experience, not fixed rules. Your comfort and confidence matter most.',
  };
}
