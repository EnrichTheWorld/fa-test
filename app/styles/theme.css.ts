import { createTheme } from '@vanilla-extract/css';

export const [themeClass, vars] = createTheme({
  colors: {
    primary: '#2c7a2c',
    primaryHover: '#45a049',
    primaryLight: '#4CAF50',
    primaryBg: '#eef7ee',
    bg: '#f4f9f4',
    white: '#ffffff',
    textMain: '#333333',
    textLabel: '#444444',
    textDesc: '#555555',
    textMuted: '#666666',
    textProgress: '#999999',
    btnBg: '#f0f0f0',
    btnBgHover: '#e0e0e0',
    error: '#e74c3c',
    errorBg: '#fdf5f5',
    border: '#cccccc',
    cardShadow: 'rgba(0,0,0,0.1)',
  },
  fonts: {
    base: '"Pretendard", sans-serif',
  },
});
