import React, { useCallback } from 'react';
import { Box, Typography, IconButton, Container } from '@mui/material';
import { styled } from '@mui/material/styles';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiArrowUp } from 'react-icons/fi';
import { animateScroll as scroll } from 'react-scroll';

const FooterContainer = styled('footer')({
  padding: '20px 0',
  backgroundColor: '#0a192f',
  borderTop: '1px solid #233554',
  textAlign: 'center',
  position: 'relative',
});

const SocialLinks = styled(Box)({
  display: 'flex',
  justifyContent: 'center',
  gap: '20px',
  marginBottom: '20px',
  '& a': {
    color: '#8892b0',
    fontSize: '20px',
    transition: 'all 0.3s ease',
    '&:hover': {
      color: '#64ffda',
      transform: 'translateY(-3px)',
    },
  },
});

const Copyright = styled(Typography)({
  color: '#8892b0',
  fontSize: '14px',
  fontFamily: 'SF Mono, Fira Code, Fira Mono, Roboto Mono, monospace',
  marginBottom: '10px',
  '& a': {
    color: '#64ffda',
    textDecoration: 'none',
    '&:hover': {
      textDecoration: 'underline',
    },
  },
});

const BackToTop = styled(IconButton)({
  position: 'fixed',
  bottom: '30px',
  right: '30px',
  backgroundColor: 'rgba(100, 255, 218, 0.1)',
  color: '#64ffda',
  width: '50px',
  height: '50px',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  zIndex: 10,
  '&:hover': {
    backgroundColor: 'rgba(100, 255, 218, 0.2)',
    transform: 'translateY(-5px)',
  },
  '& svg': {
    fontSize: '24px',
  },
});

const Footer: React.FC = () => {
  const [showScroll, setShowScroll] = React.useState(false);

  const checkScrollTop = useCallback(() => {
    if (!showScroll && window.pageYOffset > 400) {
      setShowScroll(true);
    } else if (showScroll && window.pageYOffset <= 400) {
      setShowScroll(false);
    }
  }, [showScroll]);

  const scrollToTop = () => {
    scroll.scrollToTop({
      duration: 500,
      smooth: 'easeInOutQuart',
    });
  };

  React.useEffect(() => {
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [showScroll, checkScrollTop]);

  return (
    <>
      <FooterContainer>
        <Container maxWidth="lg">
          <SocialLinks>
            <a href="mailto:your.email@example.com" aria-label="Email">
              <FiMail />
            </a>
          </SocialLinks>
          
          <Copyright>
            Designed & Built by{' '}
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
            >
              Vamshi Sandyala
            </a>
          </Copyright>
          
          <Copyright>
            Inspired by{' '}
            <a
              href="https://brittanychiang.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Brittany Chiang
            </a>
          </Copyright>
        </Container>
      </FooterContainer>

      {showScroll && (
        <BackToTop onClick={scrollToTop} aria-label="Back to top">
          <FiArrowUp />
        </BackToTop>
      )}
    </>
  );
};

export default Footer;
