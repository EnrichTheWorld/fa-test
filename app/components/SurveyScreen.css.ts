import { style } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

export const descBox = style({
  backgroundColor: vars.colors.primaryBg,
  padding: '12px',
  borderRadius: '8px',
  fontSize: '13px',
  color: vars.colors.primary,
  marginBottom: '20px',
  lineHeight: 1.4,
  wordBreak: 'keep-all',
});

export const scaleGroup = style({
  marginBottom: '15px',
});

export const scaleTitle = style({
  fontSize: '18px',
  marginBottom: '8px',
  fontWeight: 'bold',
});

export const scaleButtons = style({
  display: 'flex',
  gap: '5px',
});

export const scaleBtn = style({
  flex: 1,
  padding: '10px 0',
  fontSize: '17px',
  background: vars.colors.btnBg,
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  transition: '0.2s',
  color: vars.colors.textMain,
});

export const scaleBtnSelected = style({
  background: vars.colors.primary,
  color: vars.colors.white,
});

export const contentArea = style({
  display: 'flex',
  flexDirection: 'column',
  overflowY: 'auto',
  paddingBottom: '20px',
  flex: 1,
});

export const nextBtnWrapper = style({
  marginTop: 'auto',
  paddingTop: '10px',
});
