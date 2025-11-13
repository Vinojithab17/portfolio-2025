import React from "react";
import styled from "styled-components";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(90px, 1fr));
  gap: 32px;
  justify-items: center;
  align-items: center;
  padding: 2rem 0;
`;

const TechIcon = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  img {
    width: 70px;
    height: 70px;
    object-fit: contain;
    margin-bottom: 0.5rem;
  }
`;

function Techstack() {
  const techs = [
    { src: "https://img.icons8.com/officel/70/react.png", alt: "React" },
    { src: "https://img.icons8.com/fluency/70/node-js.png", alt: "Node.js" },
    {
      src: "https://img.icons8.com/color/70/java-coffee-cup-logo--v2.png",
      alt: "Java",
    },
    { src: "https://img.icons8.com/fluency/70/python.png", alt: "Python" },
    { src: "https://img.icons8.com/color/70/redux.png", alt: "Redux" },
    {
      src: "https://img.icons8.com/fluency/70/javascript.png",
      alt: "JavaScript",
    },
    {
      src: "https://img.icons8.com/color/70/amazon-web-services.png",
      alt: "AWS",
    },
    { src: "https://img.icons8.com/color/70/amazon-s3.png", alt: "Amazon S3" },
    { src: "https://img.icons8.com/color/70/awslambda.png", alt: "AWS Lambda" },
    { src: "https://img.icons8.com/color/70/git.png", alt: "Git" },
    { src: "https://img.icons8.com/color/70/linux.png", alt: "Linux" },
    { src: "https://img.icons8.com/color/70/mongodb.png", alt: "MongoDB" },
    { src: "https://img.icons8.com/color/70/mysql-logo.png", alt: "MySQL" },
    {
      src: "https://img.icons8.com/color/70/postgreesql.png",
      alt: "PostgreSQL",
    },
    {
      src: "https://img.icons8.com/?size=100&id=pCvIfmctRaY8&format=png&color=000000",
      alt: "Flutter",
    },
    {
      src: "https://img.icons8.com/?size=100&id=90519&format=png&color=000000",
      alt: "Spring Boot",
    },
  ];

  return (
    <Grid>
      {techs.map((tech, idx) => (
        <TechIcon key={idx}>
          <img src={tech.src} alt={tech.alt} />
        </TechIcon>
      ))}
    </Grid>
  );
}

export default Techstack;
