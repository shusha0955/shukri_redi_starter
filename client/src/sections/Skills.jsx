import { Container, Row, Col } from "react-bootstrap";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { useInView } from "react-intersection-observer";
import { useState, useEffect } from "react";
import FadeInSection from "../components/FadeInSection";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPhp,
} from "react-icons/fa";
import { SiExpress, SiBootstrap, SiMysql, SiMongodb } from "react-icons/si";

export default function Skills() {
  const skills = [
    { name: "HTML", level: 70, color: "#E44D26", icon: <FaHtml5 /> },
    { name: "CSS", level: 70, color: "#1572B6", icon: <FaCss3Alt /> },
    { name: "JavaScript", level: 60, color: "#F7DF1E", icon: <FaJs /> },
    { name: "React.js", level: 75, color: "#61DBFB", icon: <FaReact /> },
    { name: "Node.js", level: 70, color: "#68A063", icon: <FaNodeJs /> },
    { name: "Express.js", level: 65, color: "#353535", icon: <SiExpress /> },
    { name: "React Bootstrap", level: 76, color: "#7952B3", icon: <SiBootstrap /> },
    { name: "MySQL", level: 60, color: "#00618A", icon: <SiMysql /> },
    { name: "MongoDB", level: 60, color: "#4DB33D", icon: <SiMongodb /> },
    { name: "PHP", level: 50, color: "#777BB4", icon: <FaPhp /> },
  ];

  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  const [animatedLevels, setAnimatedLevels] = useState(skills.map(() => 0));
  const [iconSize, setIconSize] = useState(40);
  const [circleSize, setCircleSize] = useState(120);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    if (inView) {
      const interval = setInterval(() => {
        setAnimatedLevels((prev) =>
          prev.map((val, i) => (val < skills[i].level ? val + 2 : skills[i].level))
        );
      }, 30);
      return () => clearInterval(interval);
    }
  }, [inView]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 576) {
        setIconSize(26);
        setCircleSize(90);
      } else if (window.innerWidth < 768) {
        setIconSize(32);
        setCircleSize(105);
      } else {
        setIconSize(40);
        setCircleSize(120);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Default Bootstrap colors
  const textColor = "inherit";
  const percentColor = "inherit";
  const trailColor = "#dee2e6";
  const boxShadow = "0 4px 12px rgba(0,0,0,0.05)";

  return (
    <FadeInSection>
      <Container className="py-5" id="Skills" ref={ref}>
        <h2 className="text-center mb-4 fw-bold mt-4">
          My <span className="text-primary">Skills</span>
        </h2>

        <Row className="justify-content-center g-4">
          {skills.map((skill, index) => (
            <Col xs={6} md={4} lg={3} key={index} className="text-center">
              <div
                className={`skill-card ${hoveredIndex === index ? "glow" : ""}`}
                style={{
                  borderRadius: 14,
                  padding: "18px 12px",
                  transition: "transform 0.4s ease, box-shadow 0.3s",
                  background: "transparent",
                  boxShadow:
                    hoveredIndex === index
                      ? `0 0 25px ${skill.color}55`
                      : boxShadow,
                  transform:
                    hoveredIndex === index
                      ? "scale(1.05) translateY(-5px)"
                      : "scale(1) translateY(0)",
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className={`circle-container ${
                    hoveredIndex === index ? "rotate" : ""
                  }`}
                  style={{
                    width: circleSize,
                    height: circleSize,
                    position: "relative",
                    margin: "0 auto",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "transform 0.6s ease",
                  }}
                >
                  <CircularProgressbar
                    value={animatedLevels[index]}
                    styles={buildStyles({
                      pathColor: skill.color,
                      trailColor,
                    })}
                  />
                  <div
                    style={{
                      position: "absolute",
                      fontSize: iconSize,
                      color: skill.color,
                      transition: "transform 0.4s ease",
                    }}
                  >
                    {skill.icon}
                  </div>
                </div>

                <strong className="d-block mt-3" style={{ color: textColor }}>
                  {skill.name}
                </strong>
                <span style={{ color: percentColor }}>
                  {animatedLevels[index]}%
                </span>
              </div>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Animations */}
      <style>
        {`
          .glow {
            animation: softPulse 2.5s ease-in-out infinite;
          }
          .rotate {
            transform: rotate(5deg);
          }
          @keyframes softPulse {
            0% { box-shadow: 0 0 8px rgba(0,0,0,0.1); }
            50% { box-shadow: 0 0 25px currentColor, 0 0 40px currentColor; }
            100% { box-shadow: 0 0 8px rgba(0,0,0,0.1); }
          }
        `}
      </style>
    </FadeInSection>
  );
}
