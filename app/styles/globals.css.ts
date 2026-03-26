import { globalStyle } from '@vanilla-extract/css';
import { vars } from './theme.css';

globalStyle('*', {
  boxSizing: 'border-box',
  margin: 0,
  padding: 0,
});

globalStyle('body', {
  fontFamily: vars.fonts.base,
  backgroundColor: vars.colors.bg,
  color: vars.colors.textMain,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100vh',
  margin: 0,
});

globalStyle('ul, ol', {
  listStyle: 'none',
});

globalStyle('a', {
  textDecoration: 'none',
  color: 'inherit',
});

globalStyle('button, input, select', {
  fontFamily: 'inherit',
});
