import { useEffect, useState } from 'react';
import { Row, Col, Card, Button, Container } from 'react-bootstrap';
import API from '../api';


export default function Projects(){
  const [projects, setProjects] = useState([]);

  useEffect(()=>{
    API.get('/projects').then(res => setProjects(res.data)).catch(console.error);
  },[]);

  return (
    <Container id="projects" className="py-5">
      <h2 className="mb-4 text-center fw-bold mt-4">Projects</h2>
      <Row>
        {projects.map(p=>(
          <Col md={4} key={p._id} className="mb-3">
            <Card>
              {p.image && <Card.Img variant="top" src={p.image} />}
              <Card.Body>
                <Card.Title>{p.title}</Card.Title>
                <Card.Text>{p.description}</Card.Text>
                {p.github && <Button href={p.github} size="sm" variant="dark">GitHub</Button>}
                {p.demo && <Button href={p.demo} size="sm" className="ms-2">Live</Button>}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
