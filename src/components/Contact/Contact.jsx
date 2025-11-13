import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiTwitter } from "react-icons/fi";

const ContactSection = styled.section`
  min-height: 100vh;
  padding: 100px 20px;
  background-color: #0a192f;
  color: #e6f1ff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const Container = styled.div`
  max-width: 600px;
  text-align: center;
`;

const Title = styled(motion.h2)`
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #ccd6f6;
`;

const Subtitle = styled(motion.h3)`
  font-size: 1.5rem;
  color: #64ffda;
  margin-bottom: 2rem;
`;

const Description = styled(motion.p)`
  color: #8892b0;
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 3rem;
`;

const SocialLinks = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 2rem;
`;

const SocialLink = styled.a`
  color: #a8b2d1;
  font-size: 1.5rem;
  transition: color 0.2s ease;

  &:hover {
    color: #64ffda;
  }
`;

const Button = styled(motion.a)`
  padding: 1.25rem 1.75rem;
  background-color: transparent;
  border: 1px solid #64ffda;
  border-radius: 4px;
  color: #64ffda;
  font-size: 1rem;
  text-decoration: none;
  transition: all 0.2s ease;
  cursor: pointer;

  &:hover {
    background-color: rgba(100, 255, 218, 0.1);
  }
`;

const Contact = () => {
  return (
    <ContactSection id="contact">
      <Container>
        <Title
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Get In Touch
        </Title>
        <Subtitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Let's Build Something Together
        </Subtitle>
        <Description
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          If you have a project in mind or just want to chat, feel free to reach
          out. I'll do my best to respond as soon as possible!
        </Description>
        <SocialLinks
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <SocialLink
            href="https://github.com/Vinojithab17"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiGithub />
          </SocialLink>
          <SocialLink
            href="https://www.linkedin.com/in/vinojith-g/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiLinkedin />
          </SocialLink>
          <SocialLink href="mailto:your.email@example.com">
            <FiMail />
          </SocialLink>
        </SocialLinks>
      </Container>
    </ContactSection>
  );
};

export default Contact;
