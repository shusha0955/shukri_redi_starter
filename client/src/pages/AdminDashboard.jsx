import { useEffect, useState } from 'react';
import { Container, Form, Button, Row, Col, Card } from 'react-bootstrap';
import API, { setAuthToken } from '../api';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard(){
  const nav = useNavigate();
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ title:'', description:'', image:'', github:'', demo:'' });

  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(!token) { nav('/admin/login'); return; }
    setAuthToken(token);
    fetchProjects();
  },[]);

  const fetchProjects = async () => {
    const res = await API.get('/projects');
    setProjects(res.data);
  };

  const createProject = async (e) => {
    e.preventDefault();
    await API.post('/projects', form);
    setForm({ title:'', description:'', image:'', github:'', demo:'' });
    fetchProjects();
  };

  const deleteProject = async (id) => {
    await API.delete(`/projects/${id}`);
    fetchProjects();
  };

  return (
    <Container>
      <h2 className="mb-4 mt-5">Admin Dashboard</h2>
      <Row>
        <Col md={6}>
          <Card className="p-3 mb-3">
            <h5>Add Project</h5>
            <Form onSubmit={createProject}>
              <Form.Group className="mb-2">
                <Form.Label>Title</Form.Label>
                <Form.Control required value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Description</Form.Label>
                <Form.Control as="textarea" rows={3} value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Image URL</Form.Label>
                <Form.Control value={form.image} onChange={e=>setForm({...form, image:e.target.value})} />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>GitHub</Form.Label>
                <Form.Control value={form.github} onChange={e=>setForm({...form, github:e.target.value})} />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Live Demo</Form.Label>
                <Form.Control value={form.demo} onChange={e=>setForm({...form, demo:e.target.value})} />
              </Form.Group>
              <Button type="submit">Create</Button>
            </Form>
          </Card>
        </Col>
        <Col md={6}>
          <h5>Your Projects</h5>
          {projects.map(p=>(
            <Card key={p._id} className="mb-2">
              <Card.Body>
                <Row>
                  <Col>
                    <h6>{p.title}</h6>
                    <p>{p.description}</p>
                  </Col>
                  <Col md="auto">
                    <Button variant="danger" onClick={()=>deleteProject(p._id)}>Delete</Button>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))}
        </Col>
      </Row>
    </Container>
  );
}
