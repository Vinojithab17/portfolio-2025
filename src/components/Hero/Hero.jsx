import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import Type from "./TextDisplay";
import Logo from "../Logo/Logo";

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #0a192f;
  color: #e6f1ff;
  padding: 0 20px;
  text-align: center;
  margin: 0 auto;
  max-width: 1000px;
`;

const LogoWrapper = styled(motion.div)`
  margin-bottom: 2rem;
`;

const Title = styled(motion.h1)`
  font-size: 3.5rem;
  margin-bottom: 1rem;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Description = styled(motion.p)`
  font-size: 1.2rem;
  max-width: 600px;
  text-align: center;
  line-height: 1.6;
  margin-bottom: 2rem;
  color: #8892b0;
`;

const CTAButton = styled(motion.button)`
  padding: 1rem 2rem;
  background-color: transparent;
  border: 1px solid #64ffda;
  color: #64ffda;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: rgba(100, 255, 218, 0.1);
  }
`;

const Hero = () => {
  return (
    <HeroSection>
      <LogoWrapper
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      ></LogoWrapper>
      <h1 style={{ paddingBottom: 15 }} className="heading">
        Hi There!{" "}
        <span className="wave" role="img" aria-labelledby="wave">
          👋🏻
        </span>
      </h1>
      <Title
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        I'm Vinojith
      </Title>
      <Type />
      <Description
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        A passionate engineer who learns quickly and enjoys solving challenging
        and new problems.
      </Description>
    </HeroSection>
  );
};

export default Hero;
