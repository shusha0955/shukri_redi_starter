/*import { useState } from 'react';
import { Form, Button, Container, Alert } from 'react-bootstrap';
import API, { setAuthToken } from '../api';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin(){
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState(null);
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', form);
      const { token } = res.data;
      localStorage.setItem('token', token);
      setAuthToken(token);
      nav('/admin');
    } catch(e){
      setErr(e.response?.data?.message || 'Login failed');
    }
  };

  return (
    <Container className="col-md-6 offset-md-3">
      <h2 className="mb-3 mt-5">Admin Login</h2>
      {err && <Alert variant="danger">{err}</Alert>}
      <Form onSubmit={onSubmit}>
        <Form.Group className="mb-2">
          <Form.Label>Email</Form.Label>
          <Form.Control value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
        </Form.Group>
        <Button type="submit">Login</Button>
      </Form>
    </Container>
  );
}*/
import { useState } from 'react';
import { Form, Button, Container, Alert } from 'react-bootstrap';
import API, { setAuthToken } from '../api';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      // ✅ Correct endpoint: matches backend /auth/login
      const res = await API.post('/auth/login', form);

      const { token } = res.data;
      localStorage.setItem('token', token);
      setAuthToken(token);

      navigate('/admin');
    } catch (err) {
      console.error('Login error:', err.response?.data || err.message);
      setError(err.response?.data?.message || 'Login failed, please try again');
    }
  };

  return (
    <Container className="col-md-6 offset-md-3">
      <h2 className="mb-3 mt-5 text-center">Admin Login</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={onSubmit} className="bg-dark p-4 rounded-3 shadow-sm">
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter your admin email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            placeholder="Enter password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </Form.Group>

        <div className="text-center">
          <Button
            type="submit"
            variant="primary"
            className="px-4"
          >
            Login
          </Button>
        </div>
      </Form>
    </Container>
  );
}
