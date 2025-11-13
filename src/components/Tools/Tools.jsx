import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FiCode, FiDatabase, FiLayout, FiServer } from "react-icons/fi";

const ToolsSection = styled.section`
  padding: 100px 20px;
  background-color: #0a192f;
  color: #e6f1ff;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled(motion.h2)`
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: #ccd6f6;
  text-align: center;

  &:after {
    content: "";
    display: block;
    width: 70px;
    height: 4px;
    background-color: #64ffda;
    margin: 10px auto 0;
  }
`;

const ToolsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  padding: 2rem 0;
`;

const ToolCard = styled(motion.div)`
  background-color: #112240;
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const IconWrapper = styled.div`
  font-size: 2.5rem;
  color: #64ffda;
  margin-bottom: 1.5rem;
`;

const ToolName = styled.h3`
  font-size: 1.5rem;
  color: #e6f1ff;
  margin-bottom: 1rem;
`;

const ToolDescription = styled.p`
  color: #8892b0;
  font-size: 0.95rem;
  line-height: 1.6;
`;

const Tools = () => {
  const tools = [
    {
      icon: <FiCode />,
      name: "Frontend Development",
      description:
        "Have experience in building responsive and interactive user interfaces using modern web technologies like React, and Flutter.",
    },
    {
      icon: <FiServer />,
      name: "Backend Development",
      description:
        "have experience in creating robust server-side applications with Node.js and Express.",
    },
    {
      icon: <FiLayout />,
      name: "UI/UX Design",
      description:
        "Have less experience in designing user interfaces with Figma.",
    },
    {
      icon: <FiDatabase />,
      name: "Database Management",
      description:
        "Have experience in working with both SQL and NoSQL databases. (MySql, MongoDB)",
    },
  ];

  return (
    <ToolsSection id="tools">
      <Container>
        <Title
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          Tools & Skills
        </Title>
        <ToolsGrid>
          {tools.map((tool, index) => (
            <ToolCard
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <IconWrapper>{tool.icon}</IconWrapper>
              <ToolName>{tool.name}</ToolName>
              <ToolDescription>{tool.description}</ToolDescription>
            </ToolCard>
          ))}
        </ToolsGrid>
      </Container>
    </ToolsSection>
  );
};

export default Tools;
