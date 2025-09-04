import React, { useState, useEffect, useCallback } from 'react';
import { AppBar, Toolbar, Box, Button, Container, Slide } from '@mui/material';
import { Link as ScrollLink } from 'react-scroll';
import MenuIcon from '@mui/icons-material/Menu';
import { motion } from 'framer-motion';
import styled from '@emotion/styled';

const navLinks = [
  { name: 'About', to: 'about' },
  // { name: 'Experience', to: 'experience' },
  // { name: 'Work', to: 'projects' },
  { name: 'Contact', to: 'contact' },
];

const StyledAppBar = styled(AppBar)({
  backgroundColor: 'rgba(10, 25, 47, 0.85)',
  backdropFilter: 'blur(10px)',
  boxShadow: '0 10px 30px -10px rgba(2, 12, 27, 0.7)',
  height: '70px',
  display: 'flex',
  justifyContent: 'center',
});

const StyledToolbar = styled(Toolbar)({
  display: 'flex',
  justifyContent: 'space-between',
  padding: '0',
});

const Logo = styled(Box)({
  fontFamily: 'SF Mono, Fira Code, Fira Mono, Roboto Mono, monospace',
  color: '#64ffda',
  fontWeight: 700,
  fontSize: '1.5rem',
  cursor: 'pointer',
  '&:hover': {
    color: '#64ffda',
  },
});

const NavLinks = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '2rem',
  '@media (max-width: 768px)': {
    display: 'none',
  },
}));

const NavLink = styled(Button)(({ theme }) => ({
  color: '#ccd6f6',
  fontFamily: 'SF Mono, Fira Code, Fira Mono, Roboto Mono, monospace',
  fontSize: '0.9rem',
  padding: '0.5rem',
  position: 'relative',
  '&:after': {
    content: '""',
    position: 'absolute',
    width: '0',
    height: '2px',
    bottom: '0',
    left: '0',
    backgroundColor: '#64ffda',
    transition: 'width 0.3s ease',
  },
  '&:hover': {
    color: '#64ffda',
    backgroundColor: 'transparent',
    '&:after': {
      width: '100%',
    },
  },
}));

// Extend ButtonProps to include anchor props
interface ResumeButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  component?: React.ElementType;
  to?: string;
  href?: string;
  target?: string;
  rel?: string;
}

const ResumeButton = styled(Button)<ResumeButtonProps>({
  color: '#64ffda',
  border: '1px solid #64ffda',
  borderRadius: '4px',
  padding: '0.5rem 1rem',
  fontFamily: 'SF Mono, Fira Code, Fira Mono, Roboto Mono, monospace',
  fontSize: '0.9rem',
  marginLeft: '1rem',
  '&:hover': {
    backgroundColor: 'rgba(100, 255, 218, 0.1)',
  },
  '& a': {
    color: 'inherit',
    textDecoration: 'none',
    display: 'block',
    width: '100%',
    height: '100%',
    padding: '6px 16px',
  },
});

interface MobileMenuButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  'aria-label'?: string;
  onClick?: () => void;
}

const MobileMenuButton = styled(Button)<MobileMenuButtonProps>({
  display: 'none',
  '@media (max-width: 768px)': {
    display: 'flex',
    color: '#64ffda',
    padding: '0.5rem',
    minWidth: 'auto',
  },
});

const MobileMenu = styled(Box)({
  position: 'fixed',
  top: '0',
  right: '0',
  bottom: '0',
  width: 'min(75vw, 400px)',
  height: '100vh',
  outline: 0,
  backgroundColor: '#112240',
  zIndex: 10,
  padding: '100px 40px',
  boxShadow: '-10px 0px 30px -15px rgba(2, 12, 27, 0.7)',
  transform: 'translateX(100%)',
  transition: 'transform 0.3s cubic-bezier(0.1, 0.3, 0.3, 1)',
  '&.open': {
    transform: 'translateX(0)',
  },
});

const MobileNavLinks = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
  '& a': {
    color: '#ccd6f6',
    fontSize: '1.1rem',
    fontFamily: 'SF Mono, Fira Code, Fira Mono, Roboto Mono, monospace',
    textAlign: 'right',
    '&:hover': {
      color: '#64ffda',
    },
  },
});

interface MobileResumeButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  component?: React.ElementType;
  to?: string;
  href?: string;
  target?: string;
  rel?: string;
}

const MobileResumeButton = styled(Button)<MobileResumeButtonProps>({
  color: '#64ffda',
  border: '1px solid #64ffda',
  borderRadius: '4px',
  padding: '0.8rem 1.5rem',
  fontFamily: 'SF Mono, Fira Code, Fira Mono, Roboto Mono, monospace',
  fontSize: '1rem',
  marginTop: '2rem',
  width: '100%',
  '&:hover': {
    backgroundColor: 'rgba(100, 255, 218, 0.1)',
  },
});

const Overlay = styled(Box)({
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.7)',
  zIndex: 9,
  opacity: 0,
  pointerEvents: 'none',
  transition: 'opacity 0.3s ease-in-out',
  '&.open': {
    opacity: 1,
    pointerEvents: 'auto',
  },
});

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    const isScrolled = window.scrollY > 10;
    if (isScrolled !== scrolled) {
      setScrolled(isScrolled);
    }
  }, [scrolled]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled, handleScroll]);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    document.body.style.overflow = mobileMenuOpen ? 'auto' : 'hidden';
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <>
      <Slide appear={false} direction="down" in={!mobileMenuOpen}>
        <StyledAppBar position="fixed" elevation={scrolled ? 4 : 0}>
          <Container maxWidth="lg">
            <StyledToolbar>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <ScrollLink to="hero" smooth={true} duration={500}>
                  <Logo>VS</Logo>
                </ScrollLink>
              </motion.div>

              <NavLinks>
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
                  >
                    <ScrollLink
                      to={link.to}
                      smooth={true}
                      duration={500}
                      offset={-70}
                      style={{ cursor: 'pointer' }}
                    >
                      <NavLink>
                        <span style={{ color: '#64ffda' }}>0{index + 1}.</span> {link.name}
                      </NavLink>
                    </ScrollLink>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <ResumeButton variant="outlined" component="a" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                    Resume
                  </ResumeButton>
                </motion.div>
              </NavLinks>

              <MobileMenuButton onClick={toggleMobileMenu} aria-label="Menu">
                <MenuIcon />
              </MobileMenuButton>
            </StyledToolbar>
          </Container>
        </StyledAppBar>
      </Slide>

      <Overlay className={mobileMenuOpen ? 'open' : ''} onClick={closeMobileMenu} />

      <MobileMenu className={mobileMenuOpen ? 'open' : ''}>
        <MobileNavLinks>
          {navLinks.map((link, index) => (
            <ScrollLink
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              offset={-70}
              onClick={closeMobileMenu}
              style={{ cursor: 'pointer' }}
            >
              <Box component="span" sx={{ color: '#64ffda' }}>
                0{index + 1}.
              </Box>{' '}
              {link.name}
            </ScrollLink>
          ))}
          <MobileResumeButton
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMobileMenu}
          >
            Resume
          </MobileResumeButton>
        </MobileNavLinks>
      </MobileMenu>
    </>
  );
};

export default Header;
