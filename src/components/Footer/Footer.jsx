import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from "react-icons/fa";

const FooterSection = styled.footer`
  background-color: ${(props) => props.theme.colors.cardBackground};
  padding: 2rem 0;
  text-align: center;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const FooterContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
`;

const Copyright = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
  font-size: 0.9rem;
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1.5rem;
`;

const SocialLink = styled(motion.a)`
  color: ${(props) => props.theme.colors.text};
  font-size: 1.5rem;
  transition: color 0.2s ease;

  &:hover {
    color: ${(props) => props.theme.colors.primary};
  }
`;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/Vinojithab17",
      icon: <FaGithub />,
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/vinojith-g/",
      icon: <FaLinkedin />,
    },
    {
      name: "Email",
      url: "mailto:vinojithab17@gmail.com",
      icon: <FaEnvelope />,
    },
  ];

  return (
    <FooterSection>
      <Container>
        <FooterContent>
          <Copyright>© {currentYear} Vinojith. All rights reserved.</Copyright>
          <SocialLinks>
            {socialLinks.map((link, index) => (
              <SocialLink
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.name}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                {link.icon}
              </SocialLink>
            ))}
          </SocialLinks>
        </FooterContent>
      </Container>
    </FooterSection>
  );
};

export default Footer;
