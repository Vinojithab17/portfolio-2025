import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import profile from "../../assets/images/profile.jpeg";

const AboutSection = styled.section`
  padding: 100px 0;
  background-color: ${(props) => props.theme.colors.background};
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const ImageContainer = styled(motion.div)`
  position: relative;
  width: 100%;
  max-width: 400px;
  margin: 0 auto;

  &::before {
    content: "";
    position: absolute;
    top: 20px;
    left: 20px;
    width: 100%;
    height: 100%;
    border: 2px solid ${(props) => props.theme.colors.primary};
    z-index: -1;
  }
`;

const ProfileImage = styled.img`
  width: 100%;
  height: auto;
  border-radius: 4px;
  position: relative;
  z-index: 1;
`;

const Content = styled.div`
  color: ${(props) => props.theme.colors.text};
`;

const Title = styled(motion.h2)`
  font-size: 2.5rem;
  margin-bottom: 1.5rem;
  color: ${(props) => props.theme.colors.primary};
`;

const Description = styled(motion.p)`
  font-size: 1.1rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.textSecondary};
  margin-bottom: 1.5rem;
`;

const SkillsList = styled(motion.ul)`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  list-style: none;
  padding: 0;
  margin-top: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const SkillItem = styled.li`
  color: ${(props) => props.theme.colors.text};
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 8px;

  &::before {
    content: "▹";
    color: ${(props) => props.theme.colors.primary};
  }
`;

const About = () => {
  const skills = [
    "Java",
    "JavaScript",
    "React.js",
    "Node.js",
    "Python",
    "SQL",
    "Git",
  ];

  return (
    <AboutSection id="about">
      <Container>
        <ImageContainer
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <ProfileImage src={profile} alt="Vinojith" />
        </ImageContainer>

        <Content>
          <Title
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            About Me
          </Title>

          <Description
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Hi, I am VINOJITH GUNARATNE from Ampara, Sri Lanka. Currently I am a
            graduate from University of Moratuwa, departmant of Computer Science
            and Engineering. I'm a passionate engineer with a strong foundation
            in software engineering and a keen eye for creating elegant
            solutions. I strive to build applications that are both performant
            and user-friendly.
          </Description>

          <SkillsList
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {skills.map((skill, index) => (
              <SkillItem key={index}>{skill}</SkillItem>
            ))}
          </SkillsList>
        </Content>
      </Container>
    </AboutSection>
  );
};

export default About;
