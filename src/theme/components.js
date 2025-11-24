// src/theme/components.js

import { black } from "./colors";

const components = {
  MuiButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: '4px',
        fontSize: 16,
        fontWeight: 500,
        textTransform: 'none',
        padding: '9.5px 24px',
        transition: 'all 0.25s ease',
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
        '&:hover': {
          transform: 'translateY(-2px)',
          backgroundColor: theme.palette.primary.dark,
        },
        '&:active': {
          transform: 'translateY(0)',
        },
      }),
      containedSecondary: ({ theme }) => ({
        backgroundColor: theme.palette.secondary.main,
        color: theme.palette.secondary.contrastText,
        boxShadow: `0 8px 24px ${theme.palette.secondary.main}44`,
        '&:hover': {
          backgroundColor: theme.palette.secondary.dark,
          boxShadow: `0 12px 28px ${theme.palette.secondary.main}55`,
        },
      }),
    },
  },

  MuiCard: {
    styleOverrides: {
      root: ({ theme }) => ({
        position: 'relative',
        borderRadius: '8px',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        boxShadow: 'rgba(149, 157, 165, 0.2) 0px 8px 24px',
        backgroundColor: theme.palette.background.paper,
        '&:hover': {
          transform: 'translateY(-5px)',
        },
        cursor: 'pointer'
      }),
    },
  },

  MuiTextField: {
    styleOverrides: {
      root: ({ theme }) => ({
        marginBottom: '24px',

        // 🔹 Default TextFields (global)
        '& .MuiOutlinedInput-root': {
          fontSize: '15px',
          borderRadius: '6px',
          '& fieldset': {
            borderColor: black[100],
          },
          '&:hover fieldset': {
            borderColor: theme.palette.primary.main,
          },
          '&.Mui-focused fieldset': {
            borderColor: theme.palette.primary.main,
            borderWidth: '1.5px',
          },
        },
      }),
    },
  },

  MuiAppBar: {
    styleOverrides: {
      root: ({ theme }) => ({
        position: 'static',
        boxShadow: 'unset',
        borderRadius: 0,
        backgroundColor: 'unset'
      }),
    },
  },

  MuiChip: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: '6px',
        fontWeight: 500,
        backgroundColor: theme.palette.badge.background,
        color: theme.palette.badge.text,
      }),
    },
  },
  MuiLink: {
    styleOverrides: {
      root: ({ theme }) => ({
        textDecoration: 'unset',
        color: theme.palette.primary.main
      })
    }
  },
  MuiAlert: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: '8px',
        padding: '12px 16px',
        fontSize: '14px',
        fontWeight: 500,
      }),

      filledError: ({ theme }) => ({
        backgroundColor: theme.palette.error.main,
        color: theme.palette.error.contrastText,
      }),

      filledSuccess: ({ theme }) => ({
        backgroundColor: theme.palette.success.main,
        color: theme.palette.success.contrastText,
      }),

      filledWarning: ({ theme }) => ({
        backgroundColor: theme.palette.warning.main,
        color: theme.palette.warning.contrastText,
      }),

      filledInfo: ({ theme }) => ({
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
      }),
    },
  },
};

export default components;