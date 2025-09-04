import React from 'react';
import { Box, Button, Container } from '@mui/material';
import { motion, Variants } from 'framer-motion';
import styled from '@emotion/styled';
import { Link as ScrollLink } from 'react-scroll';

const HeroSection = styled(Box)({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: '0 0 100px',
  '@media (max-width: 768px)': {
    padding: '150px 0 80px',
  },
  '@media (max-width: 480px)': {
    padding: '120px 0 60px',
  },
});

const Greeting = styled(motion.div)({
  color: '#64ffda',
  fontFamily: 'SF Mono, Fira Code, Fira Mono, Roboto Mono, monospace',
  fontSize: 'clamp(14px, 5vw, 16px)',
  fontWeight: 400,
  marginBottom: '20px',
  display: 'flex',
  alignItems: 'center',
  '&:before': {
    content: '""',
  },
  '&:after': {
    content: '""',
    display: 'block',
    width: '300px',
    height: '1px',
    marginLeft: '20px',
    backgroundColor: '#233554',
    '@media (max-width: 768px)': {
      width: '100px',
    },
  },
});

const Name = styled(motion.h1)({
  color: '#ccd6f6',
  fontSize: 'clamp(40px, 8vw, 80px)',
  fontWeight: 700,
  lineHeight: 1.1,
  margin: '0 0 20px',
});

const Subtitle = styled(motion.h2)({
  color: '#8892b0',
  fontSize: 'clamp(20px, 6vw, 60px)',
  fontWeight: 600,
  lineHeight: 1.1,
  margin: '0 0 25px',
  '& span': {
    color: '#64ffda',
  },
});

const Description = styled(motion.div)({
  maxWidth: '540px',
  marginBottom: '50px',
  '& p': {
    color: '#8892b0',
    fontSize: '20px',
    lineHeight: 1.3,
    '@media (max-width: 768px)': {
      fontSize: '18px',
    },
  },
});

const CTAButton = styled(Button)({
  color: '#64ffda',
  backgroundColor: 'transparent',
  border: '1px solid #64ffda',
  borderRadius: '4px',
  padding: '1.25rem 1.75rem',
  fontFamily: 'SF Mono, Fira Code, Fira Mono, Roboto Mono, monospace',
  fontSize: '14px',
  lineHeight: 1,
  textDecoration: 'none',
  cursor: 'pointer',
  transition: 'all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1)',
  '&:hover, &:focus, &:active': {
    backgroundColor: 'rgba(100, 255, 218, 0.1)',
    outline: 'none',
  },
  '&:after': {
    display: 'none',
  },
});

const Hero: React.FC = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 20,
      },
    },
  };

  return (
    <HeroSection id="hero">
      <Container maxWidth="lg">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Greeting variants={itemVariants}>Hi, my name is</Greeting>
          <Name variants={itemVariants}>Vamshi Sandyala.</Name>
          <Subtitle variants={itemVariants}>
            I build things for the web.
          </Subtitle>
          <Description variants={itemVariants}>
            <motion.p>
              I'm a software engineer specializing in building (and occasionally designing) exceptional digital experiences. Currently, I'm focused on building accessible, human-centered products at{' '}
              <a href="https://yourcompany.com" target="_blank" rel="noopener noreferrer" style={{ color: '#64ffda' }}>Top Level Company</a>.
            </motion.p>
          </Description>
          <motion.div variants={itemVariants}>
            <ScrollLink to="work" smooth={true} duration={500} offset={-70}>
              <CTAButton>Check out my work!</CTAButton>
            </ScrollLink>
          </motion.div>
        </motion.div>
      </Container>
    </HeroSection>
  );
};

export default Hero;
