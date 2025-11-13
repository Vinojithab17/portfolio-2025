import React from 'react';
import { ThemeProvider } from 'styled-components';
import GlobalStyle from './styles/GlobalStyle';
import Navigation from './components/Navigation/Navigation';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Resume from './components/Resume/Resume';
import Projects from './components/Projects/Projects';
import Tools from './components/Tools/Tools';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import Techstack from './components/Tools/Stack';

const theme = {
  colors: {
    primary: '#64ffda',
    background: '#0a192f',
    text: '#ccd6f6',
    textSecondary: '#8892b0',
    cardBackground: '#112240'
  }
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Navigation />
      <Hero />
      <About />
      <Resume />
      <Projects />
      <Tools />
      <Techstack />
      <Contact />
      <Footer />
    </ThemeProvider>
  );
}

export default App;
