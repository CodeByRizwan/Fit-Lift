import React from 'react';
import './App.css';
import '@fontsource/montserrat';
import '@fontsource/bebas-neue';
import '@fontsource/open-sans';
import '@fontsource/lato';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createGlobalStyle } from 'styled-components';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TrainersSection from './components/TrainersSection';
import ContactSection from './components/ContactSection';
import MembershipSection from './components/MembershipSection';
import ScheduleSection from './components/ScheduleSection';
import GallerySection from './components/GallerySection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';

const theme = {
  colors: {
    yellow: '#FFD700',
    black: '#000000',
    white: '#FFFFFF',
    crimson: '#B22222',
    gray: '#F5F5F5',
    darkGray: '#222',
  },
  fonts: {
    heading: 'Montserrat, Bebas Neue, Arial, sans-serif',
    body: 'Open Sans, Lato, Arial, sans-serif',
  },
};

const GlobalStyle = createGlobalStyle`
  body {
    background: ${props => props.theme.colors.white};
    color: ${props => props.theme.colors.black};
    font-family: ${props => props.theme.fonts.body};
    margin: 0;
    padding: 0;
  }
`;

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<HeroSection />} />
          <Route path="/trainers" element={<TrainersSection />} />
          <Route path="/membership" element={<MembershipSection />} />
          <Route path="/schedule" element={<ScheduleSection />} />
          <Route path="/gallery" element={<GallerySection />} />
          <Route path="/location" element={<LocationSection />} />
          <Route path="/contact" element={<ContactSection />} />
        </Routes>
        <Footer />
      </Router>
    </ThemeProvider>
  );
}

export default App;
