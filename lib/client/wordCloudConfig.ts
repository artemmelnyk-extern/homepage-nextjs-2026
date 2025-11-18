export interface WordCloudConfig {
  ease: number;
  driftEnabled: boolean;
  driftStrength: number;
  shuffleInterval: number;
}

export function getWordCloudConfig(): WordCloudConfig {
  if (typeof window === 'undefined') {
    return {
      ease: 0.05,
      driftEnabled: false,
      driftStrength: 0.5,
      shuffleInterval: 7,
    };
  }

  // Read from localStorage
  const stored = localStorage.getItem('wordcloud-config');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      // fall through
    }
  }

  return {
    ease: 0.05,
    driftEnabled: false,
    driftStrength: 0.5,
    shuffleInterval: 7,
  };
}

export function setWordCloudConfig(config: Partial<WordCloudConfig>) {
  if (typeof window === 'undefined') return;
  
  const current = getWordCloudConfig();
  const updated = { ...current, ...config };
  localStorage.setItem('wordcloud-config', JSON.stringify(updated));
  
  // Trigger storage event to update components
  window.dispatchEvent(new Event('wordcloud-config-changed'));
}
