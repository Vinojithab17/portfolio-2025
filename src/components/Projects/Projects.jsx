import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import airsig from '../../assets/projects/airsig.png';
import airline from '../../assets/projects/airline.png';
import roster from '../../assets/projects/roster.png';

const ProjectsSection = styled.section`
  padding: 100px 0;
  background-color: ${(props) => props.theme.colors.background};
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const Title = styled(motion.h2)`
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: ${(props) => props.theme.colors.primary};
  text-align: center;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const ProjectCard = styled(motion.div)`
  background-color: ${(props) => props.theme.colors.cardBackground};
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 10px 30px -15px rgba(2, 12, 27, 0.7);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const ProjectImage = styled.div`
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  &:hover img {
    transform: scale(1.05);
  }
`;

const ProjectContent = styled.div`
  padding: 1.5rem;
`;

const ProjectTitle = styled.h3`
  color: ${(props) => props.theme.colors.text};
  font-size: 1.2rem;
  margin-bottom: 1rem;
`;

const ProjectDescription = styled.p`
  color: ${(props) => props.theme.colors.textSecondary};
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const TechItem = styled.span`
  color: ${(props) => props.theme.colors.primary};
  font-size: 0.8rem;
  font-family: monospace;
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 1rem;
`;

const ProjectLink = styled.a`
  color: ${(props) => props.theme.colors.text};
  font-size: 1.2rem;
  transition: color 0.2s ease;

  &:hover {
    color: ${(props) => props.theme.colors.primary};
  }
`;

const Projects = () => {
  const projects = [
    {
      title: "In-Air Signature",
      description:
        "Final year research and development project. Innovative in-air signature acquisition system addressing Intermittent Spatial Segmentation challenges (Handling Non-continuous signatures).using 2D and 3D camera approaches. Won a merit award in the National ICT Awards NBQSA 2024",
      image:airsig,
      tech: ["Leap Motion Controller", "Python", "ML"],
      github:
        "https://github.com/Air-Signature/Leap_Python/tree/AirSig_App_V_1.0",
    },
    {
      title: "B Airways",
      description:
        "Implemented a web-based application for an imaginary airline to provide services for booking tickets online.",
      image:airline,
      tech: ["React", "Node.js", "Redux", "Express", "MySQL"],
      github: "https://github.com/Vinojithab17/airline-reservation",
    },
    {
      title: "Roster Scheduler",
      description:
        "Shift scheduler for the doctors in a specific ward, the shifts will be decided using constraints satisfaction problem.",
      image:roster,
      tech: ["React", "JavaScript", "MongoDB", "Material-UI"],
      github: "https://github.com/cedar247",
      live: "https://cedar247.netlify.app/",
    },
  ];

  return (
    <ProjectsSection id="projects">
      <Container>
        <Title
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Projects
        </Title>

        <ProjectsGrid>
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProjectImage>
                <img src={project.image} alt={project.title} />
              </ProjectImage>
              <ProjectContent>
                <ProjectTitle>{project.title}</ProjectTitle>
                <ProjectDescription>{project.description}</ProjectDescription>
                <TechStack>
                  {project.tech.map((tech, techIndex) => (
                    <TechItem key={techIndex}>{tech}</TechItem>
                  ))}
                </TechStack>
                <ProjectLinks>
                  <ProjectLink
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Repository"
                  >
                    <FiGithub />
                  </ProjectLink>
                  <ProjectLink
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Live Demo"
                  >
                    <FiExternalLink />
                  </ProjectLink>
                </ProjectLinks>
              </ProjectContent>
            </ProjectCard>
          ))}
        </ProjectsGrid>
      </Container>
    </ProjectsSection>
  );
};

export default Projects;
