import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Container, Navbar, Nav, Row, Col, Alert } from 'react-bootstrap';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import OperationForm from './components/OperationForm';
import History from './components/History';
import ServiceStatus from './components/ServiceStatus';
import './App.css';

function App() {
  const [services, setServices] = useState({
    suma: { status: 'checking', port: 3001 },
    resta: { status: 'checking', port: 3002 },
    multiplicacion: { status: 'checking', port: 3003 },
    division: { status: 'checking', port: 3004 }
  });

  useEffect(() => {
    checkServicesStatus();
    const interval = setInterval(checkServicesStatus, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const checkServicesStatus = async () => {
    const serviceNames = Object.keys(services);
    
    for (const serviceName of serviceNames) {
      try {
        const response = await fetch(`http://localhost:${services[serviceName].port}/health`);
        if (response.ok) {
          setServices(prev => ({
            ...prev,
            [serviceName]: { ...prev[serviceName], status: 'online' }
          }));
        } else {
          setServices(prev => ({
            ...prev,
            [serviceName]: { ...prev[serviceName], status: 'offline' }
          }));
        }
      } catch (error) {
        setServices(prev => ({
          ...prev,
          [serviceName]: { ...prev[serviceName], status: 'offline' }
        }));
      }
    }
  };

  return (
    <Router>
      <div className="App">
        <Navbar bg="light" expand="lg" className="mb-4">
          <Container>
            <Navbar.Brand as={Link} to="/">
              🧮 Operaciones Matemáticas
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link as={Link} to="/">Calculadora</Nav.Link>
                <Nav.Link as={Link} to="/history">Historial</Nav.Link>
                <Nav.Link as={Link} to="/status">Estado de Servicios</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container fluid>
          <Row>
            <Col>
              <Routes>
                <Route path="/" element={
                  <div>
                    <Row>
                      <Col md={6}>
                        <OperationForm services={services} />
                      </Col>
                      <Col md={6}>
                        <History />
                      </Col>
                    </Row>
                  </div>
                } />
                <Route path="/history" element={<History />} />
                <Route path="/status" element={<ServiceStatus services={services} />} />
              </Routes>
            </Col>
          </Row>
        </Container>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </div>
    </Router>
  );
}

export default App;




