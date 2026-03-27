import { style } from '@vanilla-extract/css';
import { vars } from '../styles/theme.css';

export const formContainer = style({
  width: '100%',
});

export const inputGroup = style({
  textAlign: 'left',
  marginBottom: '15px',
});

export const rowGroup = style({
  display: 'flex',
  gap: '10px',
  marginBottom: '15px',
});

export const rowInput = style({
  flex: 1,
  marginBottom: 0,
});

export const label = style({
  display: 'block',
  fontSize: '13px',
  fontWeight: 'bold',
  marginBottom: '5px',
  color: vars.colors.textLabel,
});

export const input = style({
  width: '100%',
  padding: '10px',
  border: `1px solid ${vars.colors.border}`,
  borderRadius: '8px',
  boxSizing: 'border-box',
  fontSize: '14px',
  backgroundColor: vars.colors.white,
  fontFamily: 'inherit',
  transition: 'border 0.3s',
  ':focus': {
    outline: 'none',
    borderColor: vars.colors.primary,
  }
});

export const inputError = style({
  border: `1px solid ${vars.colors.error} !important`,
  backgroundColor: `${vars.colors.errorBg} !important`,
});

export const errorText = style({
  color: vars.colors.error,
  fontSize: '12px',
  marginTop: '6px',
});

export const emptyErrorText = style({
  color: vars.colors.error,
  fontSize: '13px',
  fontWeight: 'bold',
  marginTop: '10px',
  textAlign: 'center',
});

export const checkboxGroup = style({
  textAlign: 'left',
  fontSize: '12px',
  color: vars.colors.textDesc,
  marginBottom: '10px',
  lineHeight: 1.4,
  display: 'flex',
  alignItems: 'flex-start',
  gap: '8px',
});

export const checkboxLabel = style({
  cursor: 'pointer',
});

export const link = style({
  color: vars.colors.primary,
  textDecoration: 'underline',
  fontWeight: 'bold',
});

export const checkAllGroup = style({
  paddingBottom: '10px',
  borderBottom: `1px solid ${vars.colors.border}`,
  marginBottom: '15px',
});

export const checkAllLabel = style({
  fontWeight: 'bold',
  color: vars.colors.primary,
  fontSize: '15px',
  cursor: 'pointer',
});
