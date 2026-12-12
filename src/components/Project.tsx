import styled from "styled-components";
import NetflixGPTImage from "../images/netflix.jpg";

const Section = styled.section`
  padding: 100px 20px;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 2.8rem;
  text-align: center;
  margin-bottom: 60px;
  position: relative;
  color: #f8fafc;

  &::after {
    content: "";
    width: 70px;
    height: 4px;
    background-color: #38bdf8;
    position: absolute;
    bottom: -12px;
    left: 50%;
    transform: translateX(-50%);
    border-radius: 4px;
  }
`;

const Description = styled.p`
  max-width: 700px;
  margin: 0 auto 50px;
  font-size: 1.1rem;
  line-height: 1.6;
`;

const ProjectGrid = styled.div`
  display: grid;
  gap: 35px;
  max-width: 1000px;
  margin: auto;
  justify-content: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ProjectCard = styled.div`
  height: fit-content;
  background: #1e293b;
  border: 1px solid rgba(56, 189, 248, 0.25);
  border-radius: 20px;
  overflow: hidden;
  text-align: left;
  transition: all 0.35s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);

  &:hover {
    transform: translateY(-8px);
    border-color: #38bdf8;
    box-shadow: 0 15px 35px rgba(56, 189, 248, 0.2);
  }
`;

const ProjectImage = styled.div`
  background: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  ${ProjectCard}:hover & img {
    transform: scale(1.06);
  }
`;

const NetflixImage = styled.img`
  width: 100%;
  height: 230px;
  object-fit: cover;
  border-radius: 12px 12px 0 0;
`;

const ProjectInfo = styled.div`
  padding: 25px;

  h3 {
    font-size: 1.5rem;
    margin-bottom: 12px;
    color: #f8fafc;
  }

  p {
    color: #cbd5e1;
    line-height: 1.6;
    margin-bottom: 20px;
  }
`;

const TechStack = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 25px;

  span {
    background: rgba(56, 189, 248, 0.12);
    color: #7dd3fc;
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 0.85rem;
  }
`;

const ProjectLink = styled.a`
  display: inline-block;
  padding: 10px 20px;
  background: #38bdf8;
  color: #0f172a;
  border-radius: 25px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    background: #7dd3fc;
    transform: translateY(-2px);
  }
`;

export default function Projects() {
  return (
    <Section id="projects">
      <Title>My Projects</Title>
      <Description>
        A collection of applications and projects showcasing my development
        skills, creativity, and passion for building meaningful digital
        experiences.
      </Description>

      <ProjectGrid>
        <ProjectCard>
          <ProjectImage>
            <NetflixImage src={NetflixGPTImage} alt="Netflix GPT Project" />
          </ProjectImage>

          <ProjectInfo>
            <h3>Netflix GPT</h3>
            <p>
              An interactive movie discovery web application. Explore the live
              project to see its features and implementation.
            </p>

            <TechStack>
              <span>React</span>
              <span>JavaScript</span>
              <span>API Integration</span>
              <span>CSS</span>
              <span>Firebase</span>
              <span>OpenAI Integration</span>
            </TechStack>

            <ProjectLink
              href="https://netflixgpt-msm-06.web.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Live Project ↗
            </ProjectLink>
          </ProjectInfo>
        </ProjectCard>
      </ProjectGrid>
    </Section>
  );
}
