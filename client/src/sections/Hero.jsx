import { useState, useEffect } from "react";
import { Container, Button, Image, Row, Col } from "react-bootstrap";
import FadeInSection from "../components/FadeInSection";
import profileImg from "../Assets/shukriprofile.png";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import { Link as ScrollLink } from "react-scroll";

export default function Hero() {
  const [arrowOpacity, setArrowOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const fadePoint = 150;
      setArrowOpacity(scrollY < fadePoint ? 1 - scrollY / fadePoint : 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <FadeInSection>
      <Container fluid="md" className="text-center py-5" id="hero">
        {/* Profile Image */}
        <FadeInSection delay={0.1}>
          <Row className="justify-content-center mb-3">
            <Col xs="auto">
              <Image
                src={profileImg}
                roundedCircle
                alt="Shukri Redi profile"
                className="shadow-lg fade-in"
                style={{
                  width: "clamp(120px, 25vw, 200px)",
                  height: "clamp(120px, 25vw, 200px)",
                  objectFit: "cover",
                }}
              />
            </Col>
          </Row>
        </FadeInSection>

        {/* Hero Text */}
        <FadeInSection delay={0.2}>
          <h1 className="fw-bold fs-1 fs-md-2 fs-lg-1">Hi, I'm Shukri Redi 👋</h1>
        </FadeInSection>

        {/* Typewriter Text */}
        <FadeInSection delay={0.3}>
          <h2 className="fs-4 fs-md-3 mb-2" style={{ minHeight: "50px" }}>
            <Typewriter
              words={[
                "Full-Stack Developer",
                "MERN Stack Enthusiast",
                "WordPress Developer",
              ]}
              loop
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </h2>
          <p className="lead mx-auto" style={{ maxWidth: "700px" }}>
            I’m passionate about crafting modern, responsive web applications
            that turn creative ideas into impactful, real-world solutions.
          </p>
        </FadeInSection>

        {/* Buttons */}
        <FadeInSection delay={0.4}>
          <div className="d-flex flex-wrap justify-content-center gap-3 mt-3 ">
            <Button
              href="#projects"
              variant="primary"
              size="lg"
              className="px-4 py-2 rounded-pill fw-semibold shadow-sm responsive-btn glow-btn"
            >
              View Projects
            </Button>
            <Button
              href="#Contact"
              variant="outline-primary"
              size="lg"
              className="px-4 py-2 rounded-pill fw-semibold shadow-sm responsive-btn glow-btn"
            >
              Hire Me
            </Button>
          </div>
        </FadeInSection>

        {/* Social Links */}
        <FadeInSection delay={0.5}>
          <div className="d-flex justify-content-center gap-4 mt-4">
            <a
              href="https://github.com/shusha0955"
              target="_blank"
              rel="noreferrer"
              className="text-reset"
            >
              <FaGithub size={28} />
            </a>
            <a
              href="https://linkedin.com/in/shukri-redi"
              target="_blank"
              rel="noreferrer"
              className="text-reset"
            >
              <FaLinkedin size={28} />
            </a>
            <a href="mailto:shukri0955@gmail.com" className="text-reset">
              <FaEnvelope size={28} />
            </a>
          </div>
        </FadeInSection>

        {/* Scroll Down Arrow */}
        <FadeInSection delay={0.6}>
          <ScrollLink
            to="about"
            smooth
            duration={700}
            offset={-60}
            className="d-inline-block mt-5"
            style={{
              cursor: "pointer",
              textDecoration: "none",
              opacity: arrowOpacity,
              transition: "opacity 0.5s ease",
            }}
          >
            <FaArrowDown
              size={28}
              className="text-primary pulse"
            />
          </ScrollLink>
        </FadeInSection>
      </Container>

      {/* Inline Animations */}
      <style>
        {`
          /* Pulse animation for arrow */
          .pulse {
            animation: pulse 1.5s infinite;
          }
          @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
          }

          /* Fade-in animation for profile */
          .fade-in {
            animation: fadeIn 1.2s ease-in-out;
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }

          /* Responsive buttons */
          @media (max-width: 768px) {
            .responsive-btn {
              font-size: 0.875rem !important;
              padding: 10px 20px !important;
            }
          }
          @media (max-width: 480px) {
            .responsive-btn {
              font-size: 0.75rem !important;
              padding: 8px 15px !important;
            }
          }
        `}
      </style>
    </FadeInSection>
  );
}
