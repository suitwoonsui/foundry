import type { AdminStyles } from '../types';

export function getStyles(darkMode: boolean): AdminStyles {
  if (darkMode) {
    return {
      bgPrimary: '#0b1220',
      bgSecondary: '#121b2e',
      bgTertiary: '#18243d',
      bgWarning: '#2a1c0b',
      text: '#e8eefc',
      textSecondary: '#b9c6e8',
      border: '#2a3a5d',
    };
  }
  return {
    bgPrimary: '#ffffff',
    bgSecondary: '#f7f8fa',
    bgTertiary: '#eef1f6',
    bgWarning: '#fff4e5',
    text: '#101828',
    textSecondary: '#475467',
    border: '#d0d5dd',
  };
}

