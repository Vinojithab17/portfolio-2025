import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

const LogoContainer = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: ${props => props.theme.colors.primary};
  font-weight: bold;
  font-size: ${props => props.size || '1.5rem'};
`;

const LogoText = styled.span`
  font-family: 'Fira Code', monospace;
  letter-spacing: 1px;
`;

const LogoImage = styled.img`
  height: ${props => props.size || '4rem'};
  width: auto;
  object-fit: contain;
`;

const Logo = ({ size, className, imageSrc }) => {
  return (
    <LogoContainer
      size={size}
      className={className}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {imageSrc ? (
        <LogoImage src={imageSrc} alt="Logo" size={size} />
      ) : (
        <LogoText>VG</LogoText>
      )}
    </LogoContainer>
  );
};

export default Logo;
