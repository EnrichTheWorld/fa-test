import { style } from '@vanilla-extract/css';
import { vars } from './theme.css';

export const container = style({
  backgroundColor: vars.colors.white,
  width: '100%',
  maxWidth: '450px',
  height: '90vh',
  maxHeight: '700px',
  borderRadius: '20px',
  boxShadow: `0 10px 30px ${vars.colors.cardShadow}`,
  padding: '30px',
  display: 'flex',
  flexDirection: 'column',
  position: 'relative',
  overflowY: 'auto',
  boxSizing: 'border-box',
});

export const title = style({
  fontSize: '22px',
  color: vars.colors.primary,
  marginBottom: '10px',
  textAlign: 'center',
  wordBreak: 'keep-all',
  fontWeight: 'bold',
});

export const description = style({
  fontSize: '14px',
  color: vars.colors.textMuted,
  lineHeight: 1.5,
  textAlign: 'center',
  marginBottom: '20px',
});

export const btn = style({
  backgroundColor: vars.colors.primaryLight,
  color: vars.colors.white,
  border: 'none',
  padding: '15px',
  borderRadius: '10px',
  fontSize: '18px',
  fontWeight: 'bold',
  cursor: 'pointer',
  marginTop: '15px',
  transition: 'background-color 0.3s',
  width: '100%',
  textAlign: 'center',
  ':hover': {
    backgroundColor: vars.colors.primaryHover,
  },
  ':disabled': {
    backgroundColor: vars.colors.border,
    cursor: 'not-allowed',
  }
});

export const headerFlex = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '15px',
});

export const progressText = style({
  fontSize: '12px',
  color: vars.colors.textProgress,
  fontWeight: 'bold',
  margin: 0,
});

export const backBtn = style({
  border: 'none',
  background: 'none',
  color: vars.colors.textMuted,
  cursor: 'pointer',
  fontSize: '13px',
  textDecoration: 'underline',
  padding: 0,
});

export const questionText = style({
  fontSize: '22px',
  marginBottom: '15px',
  wordBreak: 'keep-all',
  lineHeight: 1.4,
  fontWeight: 'bold',
});

export const answerBtn = style({
  backgroundColor: vars.colors.btnBg,
  color: vars.colors.textMain,
  border: 'none',
  padding: '15px',
  borderRadius: '10px',
  fontSize: '18px',
  cursor: 'pointer',
  marginBottom: '10px',
  transition: '0.2s',
  textAlign: 'left',
  lineHeight: 1.4,
  width: '100%',
  wordBreak: 'keep-all',
});

export const answerBtnSelected = style({
  backgroundColor: vars.colors.primary,
  color: vars.colors.white,
});
