import React from 'react';
import { Box, Grid, Typography, Card, CardContent, CardMedia, CardActions, Container } from '@mui/material';
import { styled } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import SectionTitle from '../common/SectionTitle';

const ProjectsSection = styled(Box)(({ theme }) => ({
  padding: '100px 0',
  backgroundColor: '#0a192f',
  '@media (max-width: 768px)': {
    padding: '80px 0',
  },
}));


const ProjectCard = styled(Card)({
  backgroundColor: '#112240',
  borderRadius: '4px',
  transition: 'all 0.3s ease',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  '&:hover': {
    transform: 'translateY(-10px)',
    boxShadow: '0 20px 30px -15px rgba(2, 12, 27, 0.7)',
  },
});

const ProjectImage = styled(CardMedia)({
  height: '200px',
  position: 'relative',
  overflow: 'hidden',
  '& img': {
    objectFit: 'cover',
    width: '100%',
    height: '100%',
  },
  '&:after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(100, 255, 218, 0.1)',
    opacity: 0,
    transition: 'opacity 0.3s ease',
  },
  '&:hover:after': {
    opacity: 1,
  },
});

const ProjectContent = styled(CardContent)({
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'column',
  padding: '25px',
});

const ProjectTitle = styled(Typography)({
  color: '#ccd6f6',
  fontSize: '22px',
  fontWeight: 600,
  marginBottom: '10px',
  '& a': {
    color: 'inherit',
    textDecoration: 'none',
    '&:hover': {
      color: '#64ffda',
    },
  },
});

const ProjectDescription = styled(Typography)({
  color: '#8892b0',
  fontSize: '16px',
  lineHeight: 1.5,
  marginBottom: '20px',
  flexGrow: 1,
});

const TechList = styled(Box)({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '15px',
  marginBottom: '20px',
  '& span': {
    fontFamily: 'SF Mono, Fira Code, Fira Mono, Roboto Mono, monospace',
    fontSize: '13px',
    color: '#8892b0',
  },
});

const ProjectLinks = styled(CardActions)({
  display: 'flex',
  justifyContent: 'space-between',
  padding: '0 25px 25px',
  '& a': {
    color: '#ccd6f6',
    fontSize: '22px',
    transition: 'all 0.3s ease',
    '&:hover': {
      color: '#64ffda',
      transform: 'translateY(-3px)',
    },
  },
});

const FeaturedProjects = styled(Box)({
  marginTop: '80px',
});

const OtherProjects = styled(Box)({
  marginTop: '80px',
  '& .MuiGrid-container': {
    marginTop: '30px',
  },
});

const projects = [
  {
    id: 1,
    title: 'Project 1',
    description: 'A web application that does something amazing. Built with React, Node.js, and MongoDB.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    github: 'https://github.com',
    demo: 'https://example.com',
    image: 'https://via.placeholder.com/600x400/112240/64ffda?text=Project+1',
    featured: true,
  },
  {
    id: 2,
    title: 'Project 2',
    description: 'A mobile app that helps people track their fitness goals. Built with React Native and Firebase.',
    tags: ['React Native', 'Firebase', 'Redux'],
    github: 'https://github.com',
    demo: 'https://example.com',
    image: 'https://via.placeholder.com/600x400/112240/64ffda?text=Project+2',
    featured: true,
  },
  {
    id: 3,
    title: 'Project 3',
    description: 'An e-commerce platform with payment integration. Built with Next.js and Stripe.',
    tags: ['Next.js', 'Stripe', 'Tailwind CSS'],
    github: 'https://github.com',
    demo: 'https://example.com',
    image: 'https://via.placeholder.com/600x400/112240/64ffda?text=Project+3',
    featured: true,
  },
  {
    id: 4,
    title: 'Project 4',
    description: 'A simple weather application that shows weather forecasts.',
    tags: ['React', 'OpenWeather API', 'CSS'],
    github: 'https://github.com',
    demo: 'https://example.com',
    image: 'https://via.placeholder.com/600x400/112240/64ffda?text=Project+4',
    featured: false,
  },
  {
    id: 5,
    title: 'Project 5',
    description: 'A task management application with drag and drop functionality.',
    tags: ['React', 'DnD Kit', 'Firebase'],
    github: 'https://github.com',
    demo: 'https://example.com',
    image: 'https://via.placeholder.com/600x400/112240/64ffda?text=Project+5',
    featured: false,
  },
  {
    id: 6,
    title: 'Project 6',
    description: 'A blog platform with markdown support and syntax highlighting.',
    tags: ['Gatsby', 'GraphQL', 'Markdown'],
    github: 'https://github.com',
    demo: 'https://example.com',
    image: 'https://via.placeholder.com/600x400/112240/64ffda?text=Project+6',
    featured: false,
  },
];

const Projects: React.FC = () => {
  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <ProjectsSection id="projects">
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <SectionTitle>Some Things I've Built</SectionTitle>
          
          <FeaturedProjects>
            <Grid container spacing={4}>
              {featuredProjects.map((project, index) => (
                <Grid item xs={12} key={project.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <ProjectCard elevation={0}>
                      <ProjectImage>
                        <img src={project.image} alt={project.title} />
                      </ProjectImage>
                      <ProjectContent>
                        <ProjectTitle variant="h3">
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            {project.title}
                          </a>
                        </ProjectTitle>
                        <ProjectDescription>{project.description}</ProjectDescription>
                        <TechList>
                          {project.tags.map((tag, i) => (
                            <span key={i}>{tag}</span>
                          ))}
                        </TechList>
                        <ProjectLinks>
                          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                            <FiGithub />
                          </a>
                          <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                            <FiExternalLink />
                          </a>
                        </ProjectLinks>
                      </ProjectContent>
                    </ProjectCard>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </FeaturedProjects>

          <OtherProjects>
            <Typography variant="h3" sx={{ color: '#ccd6f6', fontSize: '24px', marginBottom: '30px' }}>
              Other Noteworthy Projects
            </Typography>
            <Grid container spacing={3}>
              {otherProjects.map((project, index) => (
                <Grid item xs={12} sm={6} md={4} key={project.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <ProjectCard>
                      <ProjectContent>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            <FiExternalLink style={{ color: '#64ffda', fontSize: '24px' }} />
                          </a>
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <FiGithub style={{ color: '#8892b0', fontSize: '20px' }} />
                          </a>
                        </Box>
                        <ProjectTitle variant="h4">
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            {project.title}
                          </a>
                        </ProjectTitle>
                        <ProjectDescription>{project.description}</ProjectDescription>
                        <TechList>
                          {project.tags.map((tag, i) => (
                            <span key={i}>{tag}</span>
                          ))}
                        </TechList>
                      </ProjectContent>
                    </ProjectCard>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </OtherProjects>
        </motion.div>
      </Container>
    </ProjectsSection>
  );
};

export default Projects;
