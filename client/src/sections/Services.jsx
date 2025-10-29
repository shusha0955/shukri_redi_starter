import { useState } from "react";
import { Container, Row, Col, Card, Modal, Button, Image } from "react-bootstrap";
import { motion } from "framer-motion";
import { Code, Layers, Cpu, Globe, MonitorSmartphone } from "lucide-react";
import { FaWordpress } from "react-icons/fa";

export default function Services() {
    const [hoveredIndex, setHoveredIndex] = useState(null);
  const [show, setShow] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const handleShow = (service) => {
    setSelectedService(service);
    setShow(true);
  };
  const handleClose = () => setShow(false);

  const services = [
    {
      icon: <Code size={40} />,
      title: "Responsive Web Development",
      description:
        "I build fast, modern, and fully responsive websites using React, Node.js, Express, and MongoDB — ensuring seamless performance across all devices.",
      details: [
        "Fully responsive layout for all screen sizes",
        "Optimized and SEO-friendly code structure",
        "Cross-browser compatibility and accessibility",
        "Modern front-end with React and Bootstrap",
      ],
      tools: [
        { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
        { name: "CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
        { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Bootstrap", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" },
      ],
    },
    {
      icon: <FaWordpress size={40} color="#21759B" />,
      title: "WordPress Development",
      description:
        "I design and customize WordPress websites that are easy to manage, SEO-friendly, and tailored to your business goals.",
      details: [
        "Custom WordPress themes and plugins",
        "WooCommerce setup for online stores",
        "Content management & optimization",
        "Security, backups, and maintenance",
      ],
      tools: [
        { name: "WordPress", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg" },
        { name: "PHP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
        { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      ],
    },
    {
      icon: <Layers size={40} />,
      title: "Full-Stack Web Application Development (MERN)",
      description:
        "I create full-stack web apps using MongoDB, Express, React, and Node.js — secure, fast, and scalable solutions from backend to frontend.",
      details: [
        "API development with Express.js",
        "User authentication and admin dashboards",
        "Database modeling and CRUD functionality",
        "Deployment on cloud servers",
      ],
      tools: [
        { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
        { name: "Express.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
        { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
        { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      ],
    },
    {
      icon: <Cpu size={40} />,
      title: "Backend API Development",
      description:
        "I develop robust backend systems and RESTful APIs with Node.js and Express to power your apps efficiently.",
      details: [
        "Secure API endpoints using JWT & bcrypt",
        "Error handling and input validation",
        "Integration with MongoDB or MySQL",
        "Documentation using Swagger or Postman",
      ],
      tools: [
        { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
        { name: "Express", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
        { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      ],
    },
    {
      icon: <MonitorSmartphone size={40} />,
      title: "Website Maintenance & Optimization",
      description:
        "I provide regular maintenance, performance optimization, and technical support to keep your website secure and efficient.",
      details: [
        "Speed optimization & caching setup",
        "Bug fixing and plugin updates",
        "Security enhancements & SSL setup",
        "Regular backups and monitoring",
      ],
      tools: [
        { name: "Google PageSpeed", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
        { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
        { name: "VS Code", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
      ],
    },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: i * 0.2, ease: "easeOut" },
    }),
  };

  return (
    <section id="Services" className="py-5 bg-body text-body">
      <Container>
        <motion.div
  className="text-center mb-5"
  initial={{ opacity: 0, y: -20 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>
  <h2 className="fw-bold mb-2">My <span className="text-primary">Services</span></h2>
  <motion.div
    className="service-underline mx-auto"
    initial={{ width: 0, opacity: 0 }}
    whileInView={{ width: 120, opacity: 1 }}
    transition={{ duration: 0.8, ease: 'easeOut' }}
  />
</motion.div>


        <Row className="g-4">
          {services.map((service, index) => (
            <Col key={index} md={4}>
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index}
              >
<Card
  className={`h-100 border-0 text-center p-4 service-card ${hoveredIndex === index ? "glow" : ""}`}
  onClick={() => handleShow(service)}
  onMouseEnter={() => setHoveredIndex(index)}
  onMouseLeave={() => setHoveredIndex(null)}
>


                  <div className="d-flex justify-content-center mb-3 text-primary">
                    {service.icon}
                  </div>
                  <Card.Body>
                    <Card.Title>{service.title}</Card.Title>
                    <Card.Text>{service.description}</Card.Text>
                  </Card.Body>
                  <Button
                    variant="outline-primary"
                    className="mt-3 rounded-pill glow-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleShow(service);
                    }}
                  >
                    View More
                  </Button>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>

        {/* Modal */}
        <Modal show={show} onHide={handleClose} centered>
          <Modal.Header closeButton className="bg-body text-body">
            <Modal.Title>{selectedService?.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body className="bg-body text-body">
            <p>{selectedService?.description}</p>
            <h6 className="fw-bold mt-3">What I Offer:</h6>
            <ul>
              {selectedService?.details?.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <h6 className="fw-bold mt-3">Tools I Use:</h6>
            <div className="d-flex flex-wrap gap-3">
              {selectedService?.tools?.map((tool, i) => (
                <div key={i} className="text-center">
                  <Image
                    src={tool.logo}
                    alt={tool.name}
                    width={35}
                    height={35}
                    className="rounded mb-1"
                  />
                  <p className="small mb-0">{tool.name}</p>
                </div>
              ))}
            </div>
          </Modal.Body>
          <Modal.Footer className="bg-body text-body">
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </section>
  );
}
