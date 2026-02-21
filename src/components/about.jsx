import React from "react";
import styled from "styled-components";
import hamdan from "../assets/Hamdan.jpg"

const Section = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 1.5rem;
`;

const Card = styled.div`
  display: flex;
  flex-direction: column;
  max-width: 1100px;
  width: 100%;
  backdrop-filter: blur(15px);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
  transition: transform 0.4s ease, box-shadow 0.4s ease;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 35px 60px rgba(0, 0, 0, 0.7);
  }

  @media (min-width: 900px) {
    flex-direction: row;
  }
`;

const ImageWrapper = styled.div`
  flex: 1;
  min-height: 320px;
  overflow: hidden;
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const Content = styled.div`
  flex: 1;
  padding: 3rem;
  color: #ffffff;
  font-family: "Poppins", sans-serif;
`;

const Title = styled.h1`
  font-family: "Playfair Display", serif;
  font-size: 2.2rem;
  color: #fcbf24;
  margin-bottom: 0.5rem;

  @media (min-width: 900px) {
    font-size: 2.8rem;
  }
`;

const Subtitle = styled.h2`
  font-weight: 400;
  color: #5a5757;
  margin-bottom: 2rem;
`;

const Paragraph = styled.p`
  line-height: 1.8;
  color: #534b4b;
  margin-bottom: 1.5rem;
  font-size: 1rem;
`;

const Highlight = styled.span`
  color: #f0b82c;
  font-weight: 600;
`;

const ButtonGroup = styled.div`
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Button = styled.a`
  padding: 0.8rem 1.6rem;
  border-radius: 40px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;
`;

const PrimaryButton = styled(Button)`
  background: linear-gradient(45deg, #c6a75e, #f5d27a);
  color: #111;

  &:hover {
    opacity: 0.85;
  }
`;

const SecondaryButton = styled(Button)`
  border: 2px solid #f5d27a;
  color: #f5d27a;

  &:hover {
    background: #f5d27a;
    color: #111;
  }
`;

const About = () => {
  return (
    <Section id="about">
      <Card>
        <ImageWrapper>
          <Image
            src={hamdan}
            alt="Hamdan bin Mohammed Al Maktoum"
          />
        </ImageWrapper>

        <Content>
          <Title>About Me</Title>
          <Subtitle>
            His Highness Sheikh Hamdan bin Mohammed Al Maktoum
          </Subtitle>

          <Paragraph>
            I serve as the Crown Prince of Dubai, dedicated to shaping a future
            driven by <Highlight>innovation</Highlight>, <Highlight>leadership</Highlight>,
            and <Highlight>humanitarian values</Highlight>.
          </Paragraph>

          <Paragraph>
            My journey blends tradition and modernity — from advancing digital
            transformation initiatives to supporting youth empowerment and
            global philanthropy.
          </Paragraph>

          <Paragraph>
            Beyond leadership, I am passionate about equestrian sports,
            endurance racing, poetry, and exploring the natural beauty of the
            world.
          </Paragraph>

          
        </Content>
      </Card>
    </Section>
  );
};

export default About;
