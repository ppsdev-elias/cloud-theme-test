import {
  createTheme,
  virtualColor,
  type MantineThemeOverride,
  type MantineColorsTuple,
  Paper,
  Card,
  colorsTuple,
  type CSSVariablesResolver,
  AppShell,
  Button,
  ActionIcon,
} from '@mantine/core';
import { Dropzone } from '@mantine/dropzone';

const newGray: MantineColorsTuple = [
  'hsl(220, 15%, 98%)',
  'hsl(220, 15%, 94%)',
  'hsl(220, 15%, 90%)',
  'hsl(220, 15%, 85%)',
  'hsl(220, 15%, 80%)',
  'hsl(220, 15%, 70%)',
  'hsl(220, 15%, 60%)',
  'hsl(220, 15%, 50%)',
  'hsl(220, 15%, 30%)',
  'hsl(220, 15%, 15%)',
];

const newDark: MantineColorsTuple = [
  'hsl(220, 20%, 90%)',
  'hsl(220, 20%, 80%)',
  'hsl(220, 20%, 65%)',
  'hsl(220, 20%, 50%)',
  'hsl(220, 20%, 35%)',
  'hsl(220, 20%, 25%)',
  'hsl(220, 20%, 18%)',
  'hsl(220, 20%, 12%)',
  'hsl(220, 20%, 8%)',
  'hsl(220, 20%, 4%)',
];

const themeColors: MantineThemeOverride['colors'] = {
  gray: newGray,
  dark: newDark,
  ["dark-background-dark"]: colorsTuple(newDark[9]),
  ["dark-background"]: colorsTuple(newDark[8]),
  ["dark-background-light"]: colorsTuple(newDark[7]),
  ["light-background-dark"]: colorsTuple(newGray[2]),
  ["light-background"]: colorsTuple(newGray[1]),
  ["light-background-light"]: colorsTuple(newGray[0]),
  ["background-light"]: virtualColor({
    name: "background-light",
    dark: "dark-background-light",
    light: "light-background-light"
  }),
  ["background"]: virtualColor({
    name: "background",
    dark: "dark-background",
    light: "light-background"
  }),
  ["background-dark"]: virtualColor({
    name: "background-dark",
    dark: "dark-background-dark",
    light: "light-background-dark"
  }),
  text: virtualColor({
    name: 'text',
    dark: 'gray',
    light: 'dark',
  }),
  blue: [
    'hsl(215, 70%, 97%)',
    'hsl(215, 70%, 92%)',
    'hsl(215, 70%, 84%)',
    'hsl(215, 70%, 72%)',
    'hsl(215, 70%, 60%)',
    'hsl(215, 70%, 50%)',
    'hsl(215, 70%, 40%)',
    'hsl(215, 70%, 30%)',
    'hsl(215, 70%, 20%)',
    'hsl(215, 70%, 10%)',
  ]
};

export const resolver: CSSVariablesResolver = (theme) => {
  return {
    variables: {},
    light: {
      '--mantine-color-text': theme.colors.dark[9], // Quase preto
      '--mantine-color-text-secondary': theme.colors.dark[5], // Cinza escuro suave (intermediário)
    },
    dark: {
      '--mantine-color-default-border': theme.colors.dark[5],
      '--mantine-color-border-dimmed': theme.colors.dark[7],
      '--mantine-color-text': theme.colors.gray[0], // Quase branco
      '--mantine-color-text-secondary': theme.colors.gray[5], // Cinza claro suave (intermediário)
    }
  }
}

export const theme: MantineThemeOverride = createTheme({
  colors: themeColors,
  white: 'hsl(225, 0%, 98%)',
  black: 'hsl(225, 15%, 10%)',
  fontFamily: "Inter, sans-serif",
  headings: {
    fontWeight: '400'
  },
  scale: 0.8,
  defaultRadius: "md",
  primaryColor: 'blue',
  autoContrast: true,
  luminanceThreshold: 0.1,
  primaryShade: {
    light: 3,
    dark: 5,
  },
  components: {
    AppShell: AppShell.extend({
      defaultProps: {
        bg: "background-dark",
        padding: "xl"
      }
    }),
    Paper: Paper.extend({
      defaultProps: {
        bg: 'background',
        withBorder: true,
        shadow: "sm",
        p: "lg"
      },
    }),
    Card: Card.extend({
      defaultProps: {
        bg: 'background',
        withBorder: true,
        bd: "1px solid var(--mantine-color-default-border)",
        shadow: "sm"
      },
    }),
    Button: Button.extend({
      defaultProps: {
        variant: 'default'
      },
      // Adiciona transição suave para qualquer variante
      styles: {
        root: {
          transition: 'color 150ms ease, background-color 150ms ease, border-color 150ms ease',
        }
      },
      vars: (theme, props) => {
        if (props.variant === 'default') {
          return {
            root: {
              "--button-bg": 'var(--mantine-color-background-filled)',
              "--button-hover": 'var(--mantine-color-background-light-filled)',
              '--button-color': 'var(--mantine-color-text-secondary)', // Começa com a cor secundária
              '--button-hover-color': 'var(--mantine-color-text)',     // Fica com a cor padrão no hover
            }
          };
        }
        return { root: {} };
      },
    }),
    ActionIcon: ActionIcon.extend({
      defaultProps: {
        variant: "default"
      },
      styles: {
        root: {
          transition: 'color 150ms ease, background-color 150ms ease, border-color 150ms ease',
        }
      },
      vars: (theme, props) => {
        if (props.variant === 'default') {
          return {
            root: {
              "--ai-bg": 'var(--mantine-color-background-filled)',
              "--ai-hover": 'var(--mantine-color-background-light-filled)',
              '--ai-color': 'var(--mantine-color-text-secondary)', // Começa com a cor secundária
              '--ai-hover-color': 'var(--mantine-color-text)',     // Fica com a cor padrão no hover
            }
          };
        }
        return { root: {} };
      },
    }),
  },
});