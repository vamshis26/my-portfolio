import React, { ReactNode } from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

const SectionTitleContainer = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  margin: '10px 0 40px',
  width: '100%',
  whiteSpace: 'nowrap',
  '&:after': {
    content: '""',
    display: 'block',
    height: '1px',
    width: '300px',
    backgroundColor: '#233554',
    position: 'relative',
    marginLeft: '20px',
    '@media (max-width: 1080px)': {
      width: '200px',
    },
    '@media (max-width: 768px)': {
      width: '100%',
    },
  },
});

const SectionNumber = styled('span')({
  color: '#64ffda',
  fontFamily: 'SF Mono, Fira Code, Fira Mono, Roboto Mono, monospace',
  fontSize: '20px',
  fontWeight: 400,
  marginRight: '10px',
});

const Title = styled('h2')({
  color: '#ccd6f6',
  fontSize: '32px',
  fontWeight: 600,
  margin: 0,
  padding: 0,
  '@media (max-width: 480px)': {
    fontSize: '24px',
  },
});

interface SectionTitleProps {
  children: ReactNode;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ children }) => {
  // If children is a string, split it to get the number and title
  if (typeof children === 'string') {
    const parts = children.split(' ');
    const number = parts[0];
    const title = parts.slice(1).join(' ');
    
    return (
      <SectionTitleContainer>
        <SectionNumber>{number}</SectionNumber>
        <Title>{title}</Title>
      </SectionTitleContainer>
    );
  }
  
  // If children is already a ReactNode, render it as is
  return (
    <SectionTitleContainer>
      <Title>{children}</Title>
    </SectionTitleContainer>
  );
};

export default SectionTitle;
