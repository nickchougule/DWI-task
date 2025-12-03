import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import Hero from './components/Hero';
import Brands from './components/Brands';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Insights from './components/Insights';      
import CallToAction from './components/CallToAction';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    background: {
      default: '#0a0a0a', 
      paper: '#171717',
    },
    primary: {
      main: '#8b5cf6',
    },
  },
  typography: {
    fontFamily: '"Inter", sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <div className="App">
        <Hero />
        <Brands />
        <Features />
        <Pricing />
        <Insights />
        <CallToAction />
        
        <footer className="text-center py-4 text-muted small">
          © 2025 DWI Task. All rights reserved.
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;