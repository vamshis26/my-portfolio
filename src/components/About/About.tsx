import React from 'react';
import { Box, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';
import { motion } from 'framer-motion';
import SectionTitle from '../common/SectionTitle';

const AboutSection = styled(Box)(({ theme }) => ({
  padding: '100px 0',
  '@media (max-width: 768px)': {
    padding: '80px 0',
  },
}));

const Content = styled(Grid)({
  alignItems: 'center',
  gap: '50px',
  '@media (max-width: 768px)': {
    flexDirection: 'column-reverse',
  },
});

const TextContent = styled(Box)({
  '& p': {
    color: '#8892b0',
    fontSize: '18px',
    lineHeight: 1.6,
    marginBottom: '20px',
    '&:last-child': {
      marginBottom: 0,
    },
    '& a': {
      color: '#64ffda',
      textDecoration: 'none',
      '&:hover': {
        textDecoration: 'underline',
      },
    },
  },
});

const SkillsList = styled(Box)({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(140px, 200px))',
  gap: '0 10px',
  padding: 0,
  margin: '20px 0 0',
  overflow: 'hidden',
  listStyle: 'none',
  '& li': {
    position: 'relative',
    marginBottom: '10px',
    paddingLeft: '20px',
    fontFamily: 'SF Mono, Fira Code, Fira Mono, Roboto Mono, monospace',
    fontSize: '14px',
    color: '#8892b0',
    '&:before': {
      content: '"▹"',
      position: 'absolute',
      left: 0,
      color: '#64ffda',
      fontSize: '14px',
      lineHeight: '12px',
    },
  },
});

const ImageContainer = styled(Box)({
  position: 'relative',
  maxWidth: '300px',
  margin: '0 auto',
  '&:hover': {
    '&:after': {
      opacity: 0,
    },
    '& .img': {
      filter: 'none',
      transform: 'translate(-5px, -5px)',
    },
  },
  '&:before, &:after': {
    content: '""',
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: '4px',
    transition: 'all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1)',
  },
  '&:before': {
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    backgroundColor: 'transparent',
    border: '2px solid #64ffda',
    zIndex: 3,
    opacity: 0.5,
  },
  '&:after': {
    content: '""',
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: '20px',
    left: '20px',
    zIndex: -1,
    transition: 'all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1)',
    border: '2px solid #64ffda',
    borderRadius: '4px',
  },
});

const ProfileImage = styled(Box)({
  position: 'relative',
  borderRadius: '4px',
  mixBlendMode: 'multiply',
  filter: 'grayscale(100%) contrast(1)',
  transition: 'all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1)',
  '&:hover': {
    filter: 'none',
  },
  '& img': {
    width: '100%',
    maxWidth: '100%',
    height: 'auto',
    display: 'block',
    borderRadius: '4px',
  },
});

const About: React.FC = () => {
  const skills = [
    'JavaScript (ES6+)',
    'TypeScript',
    'React',
    'Node.js',
    'Python',
    'Java',
    'C++',
    'SQL',
    'Git',
    'Docker',
    'AWS',
    'GraphQL',
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <AboutSection id="about">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <SectionTitle>About Me</SectionTitle>
        <Content container>
          <Grid item xs={12} md={7}>
            <TextContent>
              <motion.p variants={itemVariants}>
                Hello! My name is Vamshi, and I enjoy creating things that live on the internet. My interest in web development started back in 2018 when I began experimenting with custom Tumblr themes — turns out hacking together a custom reblog button taught me a lot about HTML & CSS!
              </motion.p>
              <motion.p variants={itemVariants}>
                Fast-forward to today, I've had the opportunity to work across different environments, including startups, large organizations, and design studios. My current focus is on building accessible and inclusive digital experiences for a variety of clients.
              </motion.p>
              <motion.p variants={itemVariants}>
                I also recently launched a course that teaches how to build a full web app with the Spotify API using Node & React.
              </motion.p>
              <motion.p variants={itemVariants}>
                Here are a few technologies I've been working with recently:
              </motion.p>
              <motion.div variants={itemVariants}>
                <SkillsList component="ul">
                  {skills.map((skill, index) => (
                    <motion.li
                      key={index}
                      variants={itemVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                    >
                      {skill}
                    </motion.li>
                  ))}
                </SkillsList>
              </motion.div>
            </TextContent>
          </Grid>
          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <ImageContainer>
                <ProfileImage className="img">
                  <img
                    src="https://via.placeholder.com/300x300/0a192f/64ffda?text=VS"
                    alt="Vamshi Sandyala"
                    loading="lazy"
                  />
                </ProfileImage>
              </ImageContainer>
            </motion.div>
          </Grid>
        </Content>
      </motion.div>
    </AboutSection>
  );
};

export default About;
