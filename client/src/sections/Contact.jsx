import { useState, useContext } from 'react';
import {
  Form,
  Button,
  Container,
  Alert,
  Spinner,
  Toast,
  ToastContainer,
  Row,
  Col,
  Card,
  ListGroup,
} from 'react-bootstrap';
import API from '../api';
import { ThemeContext } from '../ThemeContext';
import {
  FaFacebook,
  FaWhatsapp,
  FaTelegram,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaArrowRight,
} from 'react-icons/fa';
import { Link as ScrollLink } from 'react-scroll';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const { theme } = useContext(ThemeContext);

  const onSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    try {
      await API.post('/contact', form);
      setStatus({ type: 'success', text: 'Message sent — thank you!' });
      setForm({ name: '', email: '', message: '' });
      setShowToast(true);
    } catch (err) {
      console.error(err);
      setStatus({ type: 'danger', text: 'Failed to send message.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <Container className="py-5" id="Contact">
      <h2 className="mb-4 text-center fw-bold mt-4">
        Contact <span className="text-primary">Me</span>
      </h2>

      {status && <Alert variant={status.type}>{status.text}</Alert>}

      <Row className="align-items-stretch g-4">
        {/* Left Side — Contact Form */}
        <Col lg={6} md={12}>
          <Card className="p-4 shadow-sm border-0 h-100 d-flex flex-column justify-content-between">
            <div>
              <h4 className="fw-semibold mb-3">Send me a message</h4>
              <Form onSubmit={onSubmit}>
                <Form.Group className="mb-2">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </Form.Group>

                <Form.Group className="mb-2">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                  />
                </Form.Group>
              </Form>
            </div>

            {/* ✅ Bottom-Center Send Button */}
            <div className="d-flex justify-content-center mt-3">
              <Button
                onClick={onSubmit}
                disabled={sending}
                variant="primary"
                size="lg"
                className="px-4 py-2 rounded-pill fw-semibold shadow-sm fancy-btn"
              >
                {sending ? (
                  <>
                    <Spinner
                      as="span"
                      animation="border"
                      size="sm"
                      role="status"
                      aria-hidden="true"
                      className="me-2"
                    />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </Button>
            </div>
          </Card>
        </Col>

        {/* Right Side — Social Media + Quick Links */}
        <Col lg={6} md={12}>
          <Card className="p-4 shadow-sm border-0 h-100 d-flex flex-column justify-content-between text-center">
            <div>
              <h4 className="fw-semibold mb-3">Connect with me</h4>

              {/* Social Icons */}
              <Row className="justify-content-center g-3 mb-4">
                {[
                  {
                    icon: <FaFacebook size={30} />,
                    link: 'https://www.facebook.com/ShuSha55',
                    color: '#3157a9ff',
                  },
                  {
                    icon: <FaWhatsapp size={30} />,
                    link: 'https://wa.me/251916762793', 
                    color: '#25D366',
                  },
                  {
                    icon: <FaTelegram size={30} />,
                    link: 'https://t.me/yeahalabawu', 
                    color: '#0088cc',
                  },
                  {
                    icon: <FaLinkedin size={30} />,
                    link: 'https://linkedin.com/in/shukriRedi',
                    color: '#0A66C2',
                  },
                  {
                    icon: <FaEnvelope size={30} />,
                    link: 'mailto:shukri0955@gmail.com',
                    color: '#d93025',
                  },
                ].map((social, index) => (
                  <Col xs="auto" key={index}>
                    <a
                      href={social.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-decoration-none d-inline-block"
                      style={{
                        color: social.color,
                        transition: 'transform 0.25s ease, filter 0.25s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.2)';
                        e.currentTarget.style.filter = 'brightness(1.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.filter = 'brightness(1)';
                      }}
                    >
                      {social.icon}
                    </a>
                  </Col>
                ))}
              </Row>

              {/* Quick Links */}
              <h5 className="fw-semibold mb-3">Quick Links</h5>
              <ListGroup variant="flush">
                {[
                  { name: 'Home', id: 'hero' },
                  { name: 'About', id: 'about' },
                  { name: 'Skills', id: 'skills' },
                  { name: 'Projects', id: 'projects' },
                  { name: 'Testimonials', id: 'testimonials' },
                ].map((link, index) => (
                  <ListGroup.Item key={index} className="border-0 bg-transparent">
                    <ScrollLink
                      to={link.id}
                      smooth={true}
                      duration={600}
                      offset={-70}
                      className="text-decoration-none d-flex justify-content-between align-items-center link-body-emphasis"
                      style={{ cursor: 'pointer' }}
                    >
                      {link.name}
                      <FaArrowRight size={14} />
                    </ScrollLink>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </div>

            {/* Bottom-Center Call Me Button */}
            <div className="d-flex justify-content-center mt-4">
              <a
                href="tel:+251916762793" 
                className="btn btn-outline-primary px-4 py-2 rounded-pill fw-semibold shadow-sm fancy-btn"
                style={{ textDecoration: 'none' }}
              >
                <FaPhoneAlt className="me-2" />
                Call Me
              </a>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Toast Notification */}
      <ToastContainer position="bottom-end" className="p-3">
        <Toast
          onClose={() => setShowToast(false)}
          show={showToast}
          delay={3000}
          autohide
          bg="success"
        >
          <Toast.Header closeButton={false}>
            <strong className="me-auto">Success</strong>
          </Toast.Header>
          <Toast.Body>Message sent successfully!</Toast.Body>
        </Toast>
      </ToastContainer>

      {/* Button Glow + Hover Animation */}
      <style>
        {`
          .fancy-btn {
            transition: all 0.3s ease-in-out;
            border-width: 2px !important;
          }

          .fancy-btn:hover {
            transform: translateY(-4px);
            box-shadow: 0 6px 14px rgba(0, 123, 255, 0.25);
            border-color: #007bff !important;
          }

          @media (max-width: 768px) {
            .fancy-btn {
              font-size: 0.9rem;
              padding: 0.5rem 1.2rem;
            }
          }
        `}
      </style>
    </Container>
  );
}
