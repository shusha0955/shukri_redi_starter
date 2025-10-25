import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Designer, Pixel Studio",
    text: "Working with Shukri was an absolute pleasure. He transformed our rough ideas into a polished, functional web app that exceeded expectations.",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "Amina Yusuf",
    role: "Startup Founder, FlowTech",
    text: "He built our MVP in record time, with clean code and a modern UI. We’ll definitely work with him again for future projects!",
    image: "https://randomuser.me/api/portraits/women/45.jpg",
  },
   {
    name: "Sarah Johnson",
    role: "Product Designer, Pixel Studio",
    text: "Working with Shukri was an absolute pleasure. He transformed our rough ideas into a polished, functional web app that exceeded expectations.",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
      name: "Sarah Johnson",
      role: "Product Manager at TechNova",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      text: "Working with Shukri was a fantastic experience. The project was delivered on time with clean, maintainable code and a beautiful UI.",
    },
    {
      name: "Daniel Kim",
      role: "Senior Developer at CloudByte",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      text: "Shukri’s attention to detail and deep understanding of full-stack development made our app stand out. Highly recommended!",
    },
    {
      name: "Amina Hassan",
      role: "Founder of DesignCraft",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      text: "The level of creativity and problem-solving skills Shukri brought to our website was beyond expectations. Will collaborate again!",
    },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.5 },
  }),
};

const Testimonials = () => {
  return (
    <section className="py-5 " id="Testimonials">
      <Container>
        <motion.h2
          className="text-center mb-4 fw-bold mt-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          What <span className="text-primary">Clients</span> Say
        </motion.h2>

        <Row className="g-4">
          {testimonials.map((t, i) => (
            <Col key={i} md={4}>
              <motion.div
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                custom={i}
                viewport={{ once: true }}
                whileHover={{ scale: 1.03, y: -5 }}
              >
                <Card className="h-100 ">
                  <Card.Body>
                    <div className="d-flex align-items-center mb-3">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="rounded-circle me-3"
                        width="60"
                        height="60"
                      />
                      <div>
                        <h5 className="mb-0">{t.name}</h5>
                        <small className="text-light opacity-75">{t.role}</small>
                      </div>
                    </div>
                    <Card.Text className="fst-italic">“{t.text}”</Card.Text>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Testimonials;
