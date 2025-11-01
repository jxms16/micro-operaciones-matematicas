import React, { useState } from 'react';
import { Card, Form, Button, Row, Col, Alert, Spinner } from 'react-bootstrap';
import { toast } from 'react-toastify';
import axios from 'axios';

const OperationForm = ({ services }) => {
  const [formData, setFormData] = useState({
    dato_a: '',
    dato_b: '',
    operation: 'suma'
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.dato_a || !formData.dato_b) {
      toast.error('Por favor ingresa ambos números');
      return;
    }

    const dato_a = parseFloat(formData.dato_a);
    const dato_b = parseFloat(formData.dato_b);

    if (isNaN(dato_a) || isNaN(dato_b)) {
      toast.error('Los valores deben ser números válidos');
      return;
    }

    setLoading(true);
    try {
      const servicePort = services[formData.operation]?.port;
      if (!servicePort) {
        toast.error('Servicio no disponible');
        return;
      }

      const response = await axios.post(`http://localhost:${servicePort}/${formData.operation}`, {
        dato_a,
        dato_b
      });

      setResult(response.data.resultado);
      toast.success(`Resultado: ${response.data.resultado}`);
      
      // Reset form
      setFormData({
        dato_a: '',
        dato_b: '',
        operation: formData.operation
      });
    } catch (error) {
      console.error('Error:', error);
      toast.error('Error al realizar la operación');
    } finally {
      setLoading(false);
    }
  };

  const operations = [
    { value: 'suma', label: 'Suma (+)', symbol: '+' },
    { value: 'resta', label: 'Resta (-)', symbol: '-' },
    { value: 'multiplicacion', label: 'Multiplicación (×)', symbol: '×' },
    { value: 'division', label: 'División (÷)', symbol: '÷' }
  ];

  return (
    <Card className="operation-form">
      <Card.Header>
        <h4>🧮 Calculadora de Operaciones</h4>
      </Card.Header>
      <Card.Body>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Primer Número (A)</Form.Label>
                <Form.Control
                  type="number"
                  step="any"
                  name="dato_a"
                  value={formData.dato_a}
                  onChange={handleInputChange}
                  placeholder="Ingresa el primer número"
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Segundo Número (B)</Form.Label>
                <Form.Control
                  type="number"
                  step="any"
                  name="dato_b"
                  value={formData.dato_b}
                  onChange={handleInputChange}
                  placeholder="Ingresa el segundo número"
                  required
                />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Tipo de Operación</Form.Label>
            <Row>
              {operations.map((op) => (
                <Col md={6} key={op.value}>
                  <Form.Check
                    type="radio"
                    name="operation"
                    id={op.value}
                    value={op.value}
                    label={op.label}
                    checked={formData.operation === op.value}
                    onChange={handleInputChange}
                  />
                </Col>
              ))}
            </Row>
          </Form.Group>

          {result !== null && (
            <Alert variant="success" className="text-center">
              <h3 className="result-display">
                Resultado: {result}
              </h3>
            </Alert>
          )}

          <Button 
            type="submit" 
            variant="primary" 
            size="lg" 
            disabled={loading}
            className="w-100"
          >
            {loading ? (
              <>
                <Spinner animation="border" size="sm" className="me-2" />
                Calculando...
              </>
            ) : (
              `Calcular ${operations.find(op => op.value === formData.operation)?.symbol}`
            )}
          </Button>
        </Form>

        <hr />

        <div className="mt-3">
          <h6>Operaciones por URL:</h6>
          <small className="text-muted">
            También puedes realizar operaciones directamente desde la URL:
            <br />
            <code>
              http://localhost:{services[formData.operation]?.port}/{formData.operation}/query?a={formData.dato_a || 'X'}&b={formData.dato_b || 'Y'}
            </code>
          </small>
        </div>
      </Card.Body>
    </Card>
  );
};

export default OperationForm;




