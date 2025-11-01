import React, { useState, useEffect } from 'react';
import { Card, Table, Badge, Button, Row, Col, Alert, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import axios from 'axios';

const ServiceStatus = ({ services }) => {
  const [serviceStatus, setServiceStatus] = useState({});
  const [loading, setLoading] = useState(false);

  const servicesList = [
    { name: 'suma', port: 3001, description: 'Microservicio de Suma' },
    { name: 'resta', port: 3002, description: 'Microservicio de Resta' },
    { name: 'multiplicacion', port: 3003, description: 'Microservicio de Multiplicación' },
    { name: 'division', port: 3004, description: 'Microservicio de División' }
  ];

  useEffect(() => {
    checkAllServices();
    const interval = setInterval(checkAllServices, 10000); // Check every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const checkAllServices = async () => {
    setLoading(true);
    const status = {};

    for (const service of servicesList) {
      try {
        const response = await axios.get(`http://localhost:${service.port}/health`, {
          timeout: 5000
        });
        
        if (response.status === 200) {
          status[service.name] = {
            status: 'online',
            data: response.data,
            lastCheck: new Date().toLocaleTimeString()
          };
        } else {
          status[service.name] = {
            status: 'offline',
            error: 'Service returned non-200 status',
            lastCheck: new Date().toLocaleTimeString()
          };
        }
      } catch (error) {
        status[service.name] = {
          status: 'offline',
          error: error.message,
          lastCheck: new Date().toLocaleTimeString()
        };
      }
    }

    setServiceStatus(status);
    setLoading(false);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'online':
        return <Badge bg="success">🟢 Online</Badge>;
      case 'offline':
        return <Badge bg="danger">🔴 Offline</Badge>;
      default:
        return <Badge bg="secondary">⚪ Desconocido</Badge>;
    }
  };

  const getDatabaseStatus = (serviceData) => {
    if (!serviceData?.databases) return 'N/A';
    
    const { mysql, mongodb } = serviceData.databases;
    return (
      <div>
        <small>
          MySQL: <Badge bg={mysql === 'connected' ? 'success' : 'danger'}>{mysql}</Badge>
          <br />
          MongoDB: <Badge bg={mongodb === 'connected' ? 'success' : 'danger'}>{mongodb}</Badge>
        </small>
      </div>
    );
  };

  const onlineServices = Object.values(serviceStatus).filter(s => s.status === 'online').length;
  const totalServices = servicesList.length;

  return (
    <div>
      <Card className="mb-4">
        <Card.Header>
          <h4>🔧 Estado de Microservicios</h4>
        </Card.Header>
        <Card.Body>
          <Row className="mb-3">
            <Col md={6}>
              <Alert variant={onlineServices === totalServices ? 'success' : 'warning'}>
                <strong>Resumen del Sistema:</strong>
                <br />
                Servicios Online: {onlineServices}/{totalServices}
                <br />
                Estado General: {onlineServices === totalServices ? '✅ Saludable' : '⚠️ Con problemas'}
              </Alert>
            </Col>
            <Col md={6}>
              <Button 
                variant="outline-primary" 
                onClick={checkAllServices}
                disabled={loading}
                className="w-100"
              >
                {loading ? (
                  <>
                    <Spinner animation="border" size="sm" className="me-2" />
                    Verificando...
                  </>
                ) : (
                  '🔄 Verificar Estado'
                )}
              </Button>
            </Col>
          </Row>

          <Table responsive striped hover>
            <thead>
              <tr>
                <th>Servicio</th>
                <th>Puerto</th>
                <th>Estado</th>
                <th>Base de Datos</th>
                <th>Última Verificación</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {servicesList.map((service) => {
                const status = serviceStatus[service.name];
                return (
                  <tr key={service.name}>
                    <td>
                      <strong>{service.description}</strong>
                      <br />
                      <small className="text-muted">{service.name}</small>
                    </td>
                    <td>
                      <code>{service.port}</code>
                    </td>
                    <td>
                      {status ? getStatusBadge(status.status) : <Badge bg="secondary">⚪ Verificando...</Badge>}
                    </td>
                    <td>
                      {status?.data ? getDatabaseStatus(status.data) : 'N/A'}
                    </td>
                    <td>
                      {status?.lastCheck || 'Nunca'}
                    </td>
                    <td>
                      <div className="d-flex gap-2">
                        <Button
                          variant="outline-info"
                          size="sm"
                          href={`http://localhost:${service.port}/api-docs`}
                          target="_blank"
                          disabled={!status || status.status !== 'online'}
                        >
                          📚 Swagger
                        </Button>
                        <Button
                          variant="outline-success"
                          size="sm"
                          href={`http://localhost:${service.port}/health`}
                          target="_blank"
                          disabled={!status || status.status !== 'online'}
                        >
                          ❤️ Health
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>

          <div className="mt-4">
            <h6>📋 Información del Sistema</h6>
            <Row>
              <Col md={6}>
                <Card className="bg-light">
                  <Card.Body>
                    <h6>🔗 Enlaces Útiles</h6>
                    <ul className="list-unstyled">
                      <li><a href="http://localhost:3001/api-docs" target="_blank" rel="noopener noreferrer">Suma API Docs</a></li>
                      <li><a href="http://localhost:3002/api-docs" target="_blank" rel="noopener noreferrer">Resta API Docs</a></li>
                      <li><a href="http://localhost:3003/api-docs" target="_blank" rel="noopener noreferrer">Multiplicación API Docs</a></li>
                      <li><a href="http://localhost:3004/api-docs" target="_blank" rel="noopener noreferrer">División API Docs</a></li>
                    </ul>
                  </Card.Body>
                </Card>
              </Col>
              <Col md={6}>
                <Card className="bg-light">
                  <Card.Body>
                    <h6>🗄️ Bases de Datos</h6>
                    <ul className="list-unstyled">
                      <li><strong>MySQL:</strong> XAMPP (Puerto 3306)</li>
                      <li><strong>MongoDB:</strong> Local (Puerto 27017)</li>
                      <li><strong>Resilencia:</strong> Dual storage</li>
                    </ul>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

export default ServiceStatus;




