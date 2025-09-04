import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Container, Snackbar, Alert, CircularProgress } from '@mui/material';
import { styled } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { FiMail, FiSend } from 'react-icons/fi';
import SectionTitle from '../common/SectionTitle';

const ContactSection = styled(Box)(({ theme }) => ({
  padding: '100px 0',
  '@media (max-width: 768px)': {
    padding: '80px 0',
  },
}));

const ContactContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  maxWidth: '600px',
  margin: '0 auto',
  textAlign: 'center',
});

const ContactText = styled(Typography)({
  color: '#8892b0',
  fontSize: '18px',
  lineHeight: 1.6,
  marginBottom: '40px',
});

const ContactForm = styled('form')({
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
});

const inputStyle = {
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      borderColor: '#233554',
      borderRadius: '4px',
    },
    '&:hover fieldset': {
      borderColor: '#64ffda',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#64ffda',
    },
  },
  '& .MuiInputLabel-root': {
    color: '#8892b0',
    '&.Mui-focused': {
      color: '#64ffda',
    },
  },
  '& .MuiInputBase-input': {
    color: '#ccd6f6',
    fontFamily: 'Inter, sans-serif',
    '&::placeholder': {
      color: '#495670',
      opacity: 1,
    },
  },
  '& .MuiInputBase-multiline': {
    minHeight: '150px',
    alignItems: 'flex-start',
  },
};

const SubmitButton = styled(Button)({
  backgroundColor: 'transparent',
  color: '#64ffda',
  border: '1px solid #64ffda',
  borderRadius: '4px',
  padding: '1.25rem 1.75rem',
  fontSize: '14px',
  fontFamily: 'SF Mono, Fira Code, Fira Mono, Roboto Mono, monospace',
  textTransform: 'none',
  marginTop: '10px',
  alignSelf: 'flex-start',
  transition: 'all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1)',
  '&:hover': {
    backgroundColor: 'rgba(100, 255, 218, 0.1)',
    transform: 'translateY(-3px)',
  },
  '&:disabled': {
    borderColor: '#495670',
    color: '#495670',
  },
});

const SocialLinks = styled(Box)({
  display: 'flex',
  justifyContent: 'center',
  gap: '20px',
  marginTop: '60px',
  '& a': {
    color: '#8892b0',
    fontSize: '24px',
    transition: 'all 0.3s ease',
    '&:hover': {
      color: '#64ffda',
      transform: 'translateY(-3px)',
    },
  },
});

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Form submission is currently disabled. Please use the email link below to contact me.');
  };

  return (
    <ContactSection id="contact">
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          <SectionTitle>What's Next?</SectionTitle>

          <ContactContainer>
            <Typography variant="h2" sx={{ color: '#ccd6f6', fontSize: 'clamp(40px, 5vw, 60px)', marginBottom: '20px' }}>
              Get In Touch
            </Typography>

            <ContactText>
              I'm currently looking for new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </ContactText>

            <ContactForm onSubmit={handleSubmit}>
              <Box mb={2}>
                <TextField
                  fullWidth
                  label="Name"
                  variant="outlined"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  margin="normal"
                  required
                  sx={inputStyle}
                />
              </Box>
              <Box mb={2}>
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  variant="outlined"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  margin="normal"
                  required
                  sx={inputStyle}
                />
              </Box>
              <Box mb={2}>
                <TextField
                  fullWidth
                  label="Message"
                  multiline
                  rows={6}
                  variant="outlined"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  margin="normal"
                  required
                  sx={inputStyle}
                />
              </Box>

              <SubmitButton
                type="submit"
                startIcon={<FiSend />}
              >
                Send Message
              </SubmitButton>
            </ContactForm>

            <SocialLinks>
              <a href="mailto:your.email@example.com" aria-label="Email">
                <FiMail />
              </a>
            </SocialLinks>
          </ContactContainer>

        </motion.div>
      </Container>
    </ContactSection>
  );
};

export default Contact;
