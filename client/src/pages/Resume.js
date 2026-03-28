// Resume.js
import React from "react";
import styled from "styled-components";
import { FaLaptopCode, FaDatabase, FaTools } from "react-icons/fa";

// Styled Components
const PageWrapper = styled.div`
  min-height: 100vh;
  padding: 40px 20px;
  background: #020617;
`;

const Card = styled.div`
  max-width: 800px;
  margin: auto;
  padding: 30px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  transition: transform 0.3s;
  &:hover {
    transform: translateY(-5px);
  }
`;

const Name = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 5px;
  text-align: center;
`;

const Contact = styled.p`
  color: #555;
  margin-bottom: 20px;
  text-align: center;
`;

const Summary = styled.p`
  font-style: italic;
  margin-bottom: 20px;
  text-align: center;
`;

const Section = styled.section`
  margin-top: 25px;
`;

const Heading = styled.h2`
  text-align: left;
  border-bottom: 2px solid #333;
  padding-bottom: 5px;
  margin-bottom: 10px;
`;

const Subheading = styled.h3`
  text-align: left;
  margin-top: 10px;
  margin-bottom: 5px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Footer = styled.p`
  margin-top: 30px;
  font-style: italic;
  text-align: center;
`;

const List = styled.ul`
  margin-top: 5px;
  padding-left: 20px;
`;

// Component
export default function Resume() {
    return (
        <PageWrapper>
            <Card>
                <Name>Aidan Repchik</Name>
                <Contact>Toronto, ON · 416-474-0233 · aidan.repchik@gmail.com</Contact>
                <Summary>
                    A tenacious problem solver with a unique approach to issue resolution, committed to continual growth and improvement.
                </Summary>

                <Section>
                    <Heading>Highlights of Qualifications</Heading>
                    <List>
                        <li>Rapidly acquires new knowledge with strong hardware & software aptitude</li>
                        <li>Effectively manages multiple priorities and client needs</li>
                        <li>Builds strong, trusting relationships with users and colleagues</li>
                        <li>Excellent verbal and written communication skills</li>
                        <li>Valid G-class license with excellent driving record</li>
                        <li>Explains complex concepts in simple, clear language</li>
                    </List>
                </Section>

                <Section>
                    <Heading>Technical Skills</Heading>

                    <Subheading><FaLaptopCode /> Programming Languages</Subheading>
                    <p>C#, Python, Java, Swift, HTML, CSS</p>
                    <p>SQL and NoSQL databases (academic experience)</p>

                    <Subheading><FaDatabase /> Software</Subheading>
                    <p>MS Office (Word, Excel), Google Suite, VMware</p>

                    <Subheading><FaTools /> Operating Systems & Hardware</Subheading>
                    <p>Windows 7/8/10, Ubuntu Linux, macOS, iOS, Android</p>
                    <p>Knowledge of Intel & AMD processors; experience upgrading and troubleshooting motherboards, RAM, GPUs, storage devices, and printers</p>
                </Section>

                <Section>
                    <Heading>Education</Heading>
                    <p><strong>Burnhamthorpe Adult Learning Centre</strong> — Toronto, ON</p>
                    <p>OSSD (Grade 12 Diploma), 2022</p>
                    <p><em>Award: Ontario Scholar</em></p>
                </Section>

                <Section>
                    <Heading>Volunteer Experience</Heading>
                    <p><strong>Scouts Canada – 1st Sparta Scouts</strong></p>
                    <p>Assistant Youth Activities Leader (2018 – 2019)</p>
                </Section>

                <Section>
                    <Heading>Interests & Hobbies</Heading>
                    <List>
                        <li>Creates music for retro platforms (C64, Sega Genesis, Game Boy, NES)</li>
                        <li>Composes synthwave music</li>
                    </List>
                </Section>

                <Footer>References available upon request</Footer>
            </Card>
        </PageWrapper>
    );
}