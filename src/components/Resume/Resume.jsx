import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";

const ResumeSection = styled.section`
  padding: 100px 0;
  background-color: #0a192f;
  color: #ccd6f6;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: #64ffda;
  text-align: center;
`;

const Timeline = styled.div`
  position: relative;
  max-width: 800px;
  margin: 0 auto;

  &::after {
    content: "";
    position: absolute;
    width: 2px;
    background-color: #64ffda;
    top: 0;
    bottom: 0;
    left: 50%;
    margin-left: -1px;
  }
`;

const TimelineItem = styled(motion.div)`
  padding: 10px 40px;
  position: relative;
  width: 50%;
  box-sizing: border-box;

  &:nth-child(odd) {
    left: 0;
  }

  &:nth-child(even) {
    left: 50%;
  }

  &::after {
    content: "";
    position: absolute;
    width: 20px;
    height: 20px;
    background-color: #64ffda;
    border-radius: 50%;
    top: 15px;
    z-index: 1;
  }

  &:nth-child(odd)::after {
    right: -10px;
  }

  &:nth-child(even)::after {
    left: -10px;
  }
`;

const TimelineContent = styled.div`
  padding: 20px;
  background-color: #112240;
  border-radius: 6px;
  box-shadow: 0 10px 30px -15px rgba(2, 12, 27, 0.7);
`;

const TimelineDate = styled.span`
  color: #64ffda;
  font-size: 0.9rem;
  font-weight: 500;
`;

const TimelineTitle = styled.h3`
  color: #ccd6f6;
  margin: 10px 0;
  font-size: 1.2rem;
`;

const TimelineCompany = styled.h4`
  color: #8892b0;
  margin: 5px 0;
  font-size: 1rem;
`;

const TimelineDescription = styled.p`
  color: #8892b0;
  font-size: 0.9rem;
  line-height: 1.6;
`;

const Resume = () => {
  const education = [
    {
      date: "2020 - 2024",
      title: "Bachelor of Computer Science and Engineering (Hons)",
      institution: "University of Moratuwa",
      description: "Graduated with honors.",
    },
    {
      date: "2018 - 2020",
      title: "Advanced Level",
      institution: "Wesley High School",
      description: "Completed with two A's and one B in Physical Science",
    },
  ];

  const experience = [
    {
      date: "2024 - Present",
      title: "Software Engineer",
      company: "Thakshana Technologies",
      description:
        "Working on a Network Management System project. Developed services to handle real-time configuration updates and status reporting between the device and server over UDP.",
    },
    {
      date: "2023 Jul - 2024 Jun",
      title: "Visiting Instructor",
      company: "University of Moratuwa",
      description:
        "Assisted students in OOP, Python lab sessions for modules Program Construction and Programming Fundamentals,prepared and evaluated JAVA & OOP-based and Python-based programming problems.",
    },
    {
      date: "2023 Jan - 2023 July",
      title: "Software Engineering Intern",
      company: "Insighture",
      description:
        "Managed 30% front-end and 70% back-end tasks in an internal product using React, AWS Lambda, Amazon Cognito, AWS CloudFormation, Serverless.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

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
    <ResumeSection id="resume">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Resume
        </SectionTitle>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h3
            style={{
              color: "#64ffda",
              marginBottom: "2rem",
              textAlign: "center",
            }}
          >
            Education
          </h3>
          <Timeline>
            {education.map((edu, index) => (
              <TimelineItem key={index} variants={itemVariants}>
                <TimelineContent>
                  <TimelineDate>{edu.date}</TimelineDate>
                  <TimelineTitle>{edu.title}</TimelineTitle>
                  <TimelineCompany>{edu.institution}</TimelineCompany>
                  <TimelineDescription>{edu.description}</TimelineDescription>
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>

          <h3
            style={{
              color: "#64ffda",
              margin: "4rem 0 2rem",
              textAlign: "center",
            }}
          >
            Experience
          </h3>
          <Timeline>
            {experience.map((exp, index) => (
              <TimelineItem key={index} variants={itemVariants}>
                <TimelineContent>
                  <TimelineDate>{exp.date}</TimelineDate>
                  <TimelineTitle>{exp.title}</TimelineTitle>
                  <TimelineCompany>{exp.company}</TimelineCompany>
                  <TimelineDescription>{exp.description}</TimelineDescription>
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </motion.div>
      </Container>
    </ResumeSection>
  );
};

export default Resume;
