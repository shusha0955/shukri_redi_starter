import { Container, Row, Col, Button } from "react-bootstrap";
import FadeInSection from "../components/FadeInSection";

export default function About() {
  return (
    <Container className="py-5" id="about">
      <h2 className="text-center mb-4 fw-bold mt-4">
        About <span style={{ color: "#007bff" }}>Me</span>
      </h2>

      <Row className="align-items-center">
        <Col md={{ span: 8, offset: 2 }}>
          <FadeInSection delay={0.1}>
            <p className="lead">
              Hello! I'm <strong>Shukri Redi</strong>, a passionate and dedicated
              Full Stack Developer specializing in building modern, responsive web
              applications using the <strong>MERN Stack</strong>.
            </p>
          </FadeInSection>
          <FadeInSection delay={0.2}>
            <p>
              I’m currently a <strong>4th-year university student</strong> majoring in
              <strong> Information Systems</strong>. Through my studies, I’ve built a
              strong foundation in software development, databases, and system
              analysis, which I integrate into my real-world web projects.
            </p>
          </FadeInSection>
          <FadeInSection delay={0.3}>
            <p>
              Since joining the Department of Information Systems, I’ve collaborated
              with classmates and project groups on various academic and practical
              assignments. These projects — often guided by instructors — have helped
              me apply classroom knowledge to real-world challenges, strengthen my
              teamwork and communication skills, and build impactful systems that
              solve real problems.
            </p>
          </FadeInSection>
          <FadeInSection delay={0.4}>
            <p>
              I enjoy turning ideas into interactive, user-friendly experiences.
              With a solid understanding of both front-end and back-end
              technologies, I strive to create seamless and efficient solutions
              that make an impact.
            </p>
          </FadeInSection>
          <FadeInSection delay={0.5}>
            <p>
              When I’m not coding, I love exploring new technologies, contributing
              to open-source projects, and designing creative digital experiences
              to sharpen my craft every day.
            </p>
          </FadeInSection>
          {/*Download Resume Button */}
          <FadeInSection delay={0.6}>
            <div className="text-center mt-4">
              <Button
                href="/Shukri_Redi_Resume.pdf" 
                download
                variant="primary"
                size="lg"
                className="px-4 py-2 rounded-pill fw-semibold shadow-sm glow-btn"
              >
                Download Resume
              </Button>
            </div>
          </FadeInSection>
        </Col>
      </Row>

      {/*Glow Animation Style */}
      <style>
        {`
          .glow-btn {
            transition: all 0.3s ease;
            box-shadow: 0 0 0 rgba(0, 123, 255, 0);
          }

          .glow-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 0 15px rgba(0, 123, 255, 0.6);
          }
        `}
      </style>
    </Container>
  );
}
