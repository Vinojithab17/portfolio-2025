import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "../Logo/Logo";
import kakashi from "../../assets/images/kakashi2.png";

const Nav = styled(motion.nav)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 70px;
  background-color: rgba(10, 25, 47, 0.85);
  backdrop-filter: blur(10px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 50px;
  z-index: 1000;

  @media (max-width: 768px) {
    padding: 0 25px;
  }

  & > a {
    display: flex;
    align-items: center;
    height: 100%;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled.a`
  color: #ccd6f6;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s ease;

  &:hover {
    color: #64ffda;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: #64ffda;
  font-size: 1.5rem;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileMenu = styled(motion.div)`
  display: none;
  position: fixed;
  top: 70px;
  left: 0;
  right: 0;
  background-color: #112240;
  padding: 2rem;

  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileNavLink = styled(motion.a)`
  display: block;
  color: #ccd6f6;
  text-decoration: none;
  font-size: 1.2rem;
  padding: 1rem 0;
  text-align: center;

  &:hover {
    color: #64ffda;
  }
`;

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navVariants = {
    hidden: { y: -100 },
    visible: { y: 0 },
  };

  const menuVariants = {
    closed: { opacity: 0, y: -20 },
    open: { opacity: 1, y: 0 },
  };

  return (
    <>
      <Nav
        variants={navVariants}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.5 }}
        style={{
          boxShadow: isScrolled
            ? "0 10px 30px -10px rgba(2,12,27,0.7)"
            : "none",
        }}
      >
        <Logo as="a" href="#" imageSrc={kakashi} />
        <NavLinks>
          <NavLink href="#about">About</NavLink>
          <NavLink href="#resume">Resume</NavLink>
          <NavLink href="#projects">Projects</NavLink>
          <NavLink href="#tools">Tools</NavLink>
          <NavLink href="#contact">Contact</NavLink>
        </NavLinks>
        <MobileMenuButton
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </MobileMenuButton>
      </Nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenu
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
          >
            <MobileNavLink
              href="#about"
              onClick={() => setIsMobileMenuOpen(false)}
              whileHover={{ x: 10 }}
            >
              About
            </MobileNavLink>
            <MobileNavLink
              href="#resume"
              onClick={() => setIsMobileMenuOpen(false)}
              whileHover={{ x: 10 }}
            >
              Resume
            </MobileNavLink>
            <MobileNavLink
              href="#projects"
              onClick={() => setIsMobileMenuOpen(false)}
              whileHover={{ x: 10 }}
            >
              Projects
            </MobileNavLink>
            <MobileNavLink
              href="#tools"
              onClick={() => setIsMobileMenuOpen(false)}
              whileHover={{ x: 10 }}
            >
              Tools
            </MobileNavLink>
            <MobileNavLink
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              whileHover={{ x: 10 }}
            >
              Contact
            </MobileNavLink>
          </MobileMenu>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
