/* The following can be applied to all our pages, to keep the colours and fonts consistent and sleek throughout. 
To use this, we can import the theme in the theme provider once, at the entry point in the app, so it applied globally. */


import { createTheme, ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#ffb6b9', //background colour i.e button background. Millenial pink
            contrastText: '#3E3E3E', // Soft charocal colour
    },
    secondary: {
        main: '#fcd5ce', // soft pastel/peach/pink colour
        contrastText: '#3E3E3E',
    },

    background: {
        default: '#fff0f5', // background: lavender blush. V pale pink. Used as default background colour in app.
        paper: '#ffffff', // White colour. Used for background of cards, app bars, containers etc.
    }, // Pages will have a soft pale pink blush base and any components will be on white surfaces. 
    
    text: {
        primary: '#3e3e3e',
        secondary: '#7e7e7e', //Medium grey. Used for subtext, labels, descriptions etc.
    },
    },

    typography: {
        fontFamily: '"Quicksand", "Arial", sans-serif',
        h1: {
            fontFamily: '"Playfair Display", serif',
            fontSize: '3rem',
            fontWeight: '700',

        },
        h2: {
            fontFamily: '"Playfair Display", serif',
            fontSize: '2.25rem',
            fontWeight: '600',
        },
             h3: { fontFamily: '"Playfair Display", serif',
                fontSize: '1.75rem',
                fontWeight: '600',
        },

        body: {
            fontFamily: '"Quicksand, sans-serif',
            fontSize: '1rem',
            fontWeight: '400',
        },
        
        button: {
            fontFamily: '"Shadows Into Light", cursive',
            fontWeight: 600,
            fontSize: '0.9rem',
            textTransform: 'none',
        },
    
    },
});

export default theme;


