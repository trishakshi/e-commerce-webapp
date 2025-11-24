import { black, blue, green, primary, red, white, yellow } from "./colors"

export const lightPalette = {
  mode: "light",

  // Backgrounds
  background: {
    default: white[100],       // Main app background
    paper: white[900],         // Cards, surfaces
  },

  // Text
  text: {
    primary: black[900],
    secondary: black[700],
    disabled: black[400],
  },

  // Primary brand colors
  primary: {
    light: primary[300],
    main: primary[600],
    dark: primary[800],
    contrastText: white[900],
  },

  // Supporting semantic colors
  secondary: {
    light: blue[300],
    main: blue[600],
    dark: blue[800],
    contrastText: white[900],
  },

  success: {
    light: green[300],
    main: green[700],
    dark: green[900],
    contrastText: white[900],
  },

  error: {
    light: red[300],
    main: red[700],
    dark: red[900],
    contrastText: white[900],
  },

  warning: {
    light: yellow[300],
    main: yellow[700],
    dark: yellow[900],
    contrastText: black[900],
  },

  // Borders / dividers
  divider: white[200],
};

export const darkPalette = {
  mode: "dark",

  // Backgrounds
  background: {
    default: black[900],       // Main dark background
    paper: black[800],         // Cards / inner surfaces
  },

  // Text
  text: {
    primary: white[900],
    secondary: white[200],
    disabled: white[100],
  },

  // Primary brand
  primary: {
    light: primary[400],
    main: primary[700],
    dark: primary[900],
    contrastText: white[900],
  },

  // Supporting semantic colors
  secondary: {
    light: blue[400],
    main: blue[700],
    dark: blue[900],
    contrastText: white[900],
  },

  success: {
    light: green[400],
    main: green[600],
    dark: green[900],
    contrastText: white[900],
  },

  error: {
    light: red[400],
    main: red[700],
    dark: red[900],
    contrastText: white[900],
  },

  warning: {
    light: yellow[300],
    main: yellow[600],
    dark: yellow[900],
    contrastText: black[900],
  },

  // Borders / dividers
  divider: white[200],
};