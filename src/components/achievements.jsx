import React from "react";
import { Container, Tab, Nav, Card } from "react-bootstrap";
import "./achievements.css";

function CrownPrinceTabs() {
  return (
    <div className="dark-section">
      <Container className="py-5">
        <h2 className="text-center fw-bold mb-4 text-light">
          My achievements
        </h2>

        <Tab.Container defaultActiveKey="leadership">
          <Nav
            variant="pills"
            className="justify-content-center flex-wrap mb-4 custom-nav"
          >
            <Nav.Item>
              <Nav.Link eventKey="leadership">Leadership</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="economic">Economic Growth</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="technology">Innovation</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="youth">Youth Empowerment</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="infrastructure">Infrastructure</Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link eventKey="humanitarian">Humanitarian</Nav.Link>
            </Nav.Item>
          </Nav>

          <Tab.Content className="fade-content">
            {/* Leadership */}
            <Tab.Pane eventKey="leadership">
              <Card className="dark-card">
                <Card.Body>
                  <Card.Title>Leadership & Governance</Card.Title>
                  <Card.Text>
                    As the Crown Prince of Dubai, my leadership philosophy has
                    always centered on excellence, accountability, and future
                    readiness. I have worked closely with national leadership
                    to ensure that Dubai’s governance model remains agile,
                    transparent, and performance-driven. Through my role in
                    overseeing executive strategies, I have focused on
                    strengthening institutional efficiency and embedding a
                    culture of innovation across government entities.
                  </Card.Text>
                  <Card.Text>
                    My commitment has been to transform public services into
                    seamless, citizen-focused systems powered by digital
                    integration and measurable performance standards. I believe
                    that effective governance is not only about policy, but
                    about delivering tangible impact that enhances quality of
                    life, builds trust, and secures long-term national
                    resilience.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Tab.Pane>

            {/* Economic */}
            <Tab.Pane eventKey="economic">
              <Card className="dark-card">
                <Card.Body>
                  <Card.Title>Economic Development & Strategic Growth</Card.Title>
                  <Card.Text>
                    I have actively supported comprehensive economic agendas
                    designed to diversify Dubai’s economy beyond traditional
                    revenue streams. By fostering entrepreneurship, supporting
                    small and medium enterprises, and attracting global
                    investment, we have strengthened Dubai’s position as a
                    leading international financial and commercial hub.
                  </Card.Text>
                  <Card.Text>
                    My focus has been on building a resilient, knowledge-based
                    economy driven by innovation, technology, and global
                    partnerships. Through forward-looking economic planning,
                    we aim to create sustainable growth opportunities,
                    encourage private sector expansion, and position Dubai
                    among the world’s most competitive cities for business
                    excellence.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Tab.Pane>

            {/* Innovation */}
            <Tab.Pane eventKey="technology">
              <Card className="dark-card">
                <Card.Body>
                  <Card.Title>Technology, Innovation & Future Vision</Card.Title>
                  <Card.Text>
                    Innovation is at the heart of Dubai’s transformation. I
                    have championed the adoption of artificial intelligence,
                    blockchain systems, smart mobility solutions, and digital
                    government platforms to ensure our city remains globally
                    competitive in the Fourth Industrial Revolution.
                  </Card.Text>
                  <Card.Text>
                    By supporting research institutions, technology startups,
                    and advanced infrastructure development, we are creating
                    an ecosystem where innovation thrives. My objective is to
                    make Dubai not only a consumer of advanced technologies,
                    but a global contributor and leader in shaping the future
                    digital economy.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Tab.Pane>

            {/* Youth */}
            <Tab.Pane eventKey="youth">
              <Card className="dark-card">
                <Card.Body>
                  <Card.Title>Youth Empowerment & Human Capital Development</Card.Title>
                  <Card.Text>
                    I firmly believe that investing in youth is investing in
                    the future of our nation. Through leadership initiatives,
                    entrepreneurship programs, and education reforms, I have
                    supported the development of young Emirati talent across
                    diverse sectors.
                  </Card.Text>
                  <Card.Text>
                    By cultivating creativity, critical thinking, and
                    innovation among young leaders, we are preparing a
                    generation capable of shaping global industries and
                    advancing national progress. Empowering youth ensures
                    sustainable development that extends far beyond today’s
                    achievements.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Tab.Pane>

            {/* Infrastructure */}
            <Tab.Pane eventKey="infrastructure">
              <Card className="dark-card">
                <Card.Body>
                  <Card.Title>Infrastructure & Sustainable Urban Development</Card.Title>
                  <Card.Text>
                    I have supported strategic infrastructure projects that
                    enhance smart mobility, environmental sustainability,
                    housing development, and world-class connectivity.
                    Infrastructure is the backbone of any thriving city, and
                    our investments reflect a commitment to innovation and
                    long-term urban planning.
                  </Card.Text>
                  <Card.Text>
                    By integrating sustainability principles with rapid urban
                    expansion, we ensure that Dubai remains one of the most
                    livable, efficient, and future-ready cities in the world.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Tab.Pane>

            {/* Humanitarian */}
            <Tab.Pane eventKey="humanitarian">
              <Card className="dark-card">
                <Card.Body>
                  <Card.Title>Humanitarian & Community Initiatives</Card.Title>
                  <Card.Text>
                    Guided by the core values of compassion and solidarity,
                    I have supported humanitarian programs that extend beyond
                    borders, offering relief and support to communities in
                    need. Strengthening social cohesion and fostering unity
                    remain central to my vision.
                  </Card.Text>
                  <Card.Text>
                    Through charitable initiatives and community engagement
                    programs, we continue to promote inclusivity, well-being,
                    and a culture of generosity that reflects the enduring
                    principles of our nation.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Tab.Pane>
          </Tab.Content>
        </Tab.Container>
      </Container>
    </div>
  );
}

export default CrownPrinceTabs;
