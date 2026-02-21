import React from "react";
import { Container, Row, Col, Card, Badge } from "react-bootstrap";
import "./projects.css";

const projects = [
  {
    title: "Humanitarian & Global Aid Initiatives",
    subtitle: "Philanthropy & Social Impact",
    description:
      "Leading humanitarian efforts through global relief programs, education funding, healthcare support, and rapid disaster response initiatives. Committed to improving lives across vulnerable communities locally and internationally through sustainable development and charitable partnerships.",
    tag: "Humanitarian",
  },
  {
    title: "20-Minute City",
    subtitle: "Smart Urban Living",
    description:
      "Ensuring 80% of essential services are accessible within 20 minutes by walking, cycling, or public transport.",
    tag: "Urban Planning",
  },
  {
    title: "Dubai RDI Ecosystem",
    subtitle: "Research & Development Platform",
    description:
      "Integrating research institutions, private sector innovation, and government strategy into one unified ecosystem.",
    tag: "Technology",
  },
  {
    title: "Disease Early Detection System",
    subtitle: "AI Healthcare Initiative",
    description:
      "Advanced early-diagnosis programs to detect chronic diseases before complications arise.",
    tag: "Healthcare",
  },
  {
    title: "City Terminal Initiative",
    subtitle: "Smart Travel Experience",
    description:
      "Allowing passengers to complete check-in procedures at city terminals before reaching the airport.",
    tag: "Mobility",
  },
  {
    title: "Jumeirah Beach Development",
    subtitle: "Waterfront Enhancement",
    description:
      "Upgrading beachfront infrastructure to enhance lifestyle, tourism, and public experiences.",
    tag: "Development",
  },
];
const CrownPrinceProjects = () => {
  return (
    <div className="dark-section">
      <Container>
        <div className="text-center header-section">
          <h1 className="main-title">
            Visionary Projects of the Crown Prince
          </h1>
          <p className="subtitle">
            A portfolio of transformative initiatives shaping the future of Dubai
            through innovation, sustainability, and global leadership.
          </p>
        </div>

        <Row>
          {projects.map((project, index) => (
            <Col key={index} lg={4} md={6} sm={12} className="mb-4">
              <Card bg="dark" className="project-card h-100">
                <Card.Body>
                  <Badge className="project-badge mb-3">
                    {project.tag}
                  </Badge>

                  <Card.Title className="project-title">
                    {project.title}
                  </Card.Title>

                  <Card.Subtitle className="project-subtitle mb-3">
                    {project.subtitle}
                  </Card.Subtitle>

                  <Card.Text className="project-text">
                    {project.description}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <div className="text-center footer-text">
          Designed for strategic presentation.
        </div>
      </Container>
    </div>
  );
};

export default CrownPrinceProjects;