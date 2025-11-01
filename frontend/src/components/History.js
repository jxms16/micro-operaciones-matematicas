import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Row, Col, Spinner, Alert, Badge, Modal, Form } from 'react-bootstrap';
import { toast } from 'react-toastify';
import axios from 'axios';

const History = () => {
  const [histories, setHistories] = useState({
    suma: [],
    resta: [],
    multiplicacion: [],
    division: []
  });
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('suma');
  const [editingOperation, setEditingOperation] = useState(null);
  const [editFormData, setEditFormData] = useState({ tipo_operacion: '', dato_a: '', dato_b: '' });

  const services = {
    suma: { port: 3001, name: 'Suma' },
    resta: { port: 3002, name: 'Resta' },
    multiplicacion: { port: 3003, name: 'Multiplicación' },
    division: { port: 3004, name: 'División' }
  };

  useEffect(() => {
    loadAllHistories();
  }, []);

  const loadAllHistories = async () => {
    setLoading(true);
    const newHistories = { ...histories };

    for (const [serviceName, service] of Object.entries(services)) {
      try {
        const response = await axios.get(`http://localhost:${service.port}/${serviceName}?limit=20`);
        // Normalizar items: asegurar id y source
        newHistories[serviceName] = (response.data || []).map(item => ({
          ...item,
          id: item.id || item._id || item._id?.$oid || undefined,
          source: item.source || (item._id || item._id?.$oid ? 'mongo' : 'mysql')
        }));
      } catch (error) {
        console.error(`Error loading ${serviceName} history:`, error);
        newHistories[serviceName] = [];
      }
    }

    setHistories(newHistories);
    setLoading(false);
  };

  const openEditModal = (operation) => {
    setEditingOperation(operation);
    setEditFormData({
      tipo_operacion: operation.tipo_operacion,
      dato_a: operation.dato_a,
      dato_b: operation.dato_b
    });
  };

  const closeEditModal = () => {
    setEditingOperation(null);
    setEditFormData({ tipo_operacion: '', dato_a: '', dato_b: '' });
  };

  const updateOperation = async () => {
    if (!editingOperation) return;

    const dato_a = parseFloat(editFormData.dato_a);
    const dato_b = parseFloat(editFormData.dato_b);
    const nuevaOperacion = editFormData.tipo_operacion;

    if (isNaN(dato_a) || isNaN(dato_b)) {
      toast.error('Los valores deben ser números válidos');
      return;
    }

    // Validar división por cero
    if (nuevaOperacion === 'division' && dato_b === 0) {
      toast.error('No se puede dividir por cero');
      return;
    }

    try {
      const source = editingOperation.source;
      
      // Si cambió la operación, necesitamos crear en el nuevo servicio y eliminar del antiguo
      if (nuevaOperacion !== editingOperation.tipo_operacion) {
        // Primero crear la nueva operación en el servicio correcto
        const nuevoService = services[nuevaOperacion];
        
        // Calcular el resultado según la nueva operación
        let resultado;
        switch(nuevaOperacion) {
          case 'suma': resultado = dato_a + dato_b; break;
          case 'resta': resultado = dato_a - dato_b; break;
          case 'multiplicacion': resultado = dato_a * dato_b; break;
          case 'division': resultado = dato_a / dato_b; break;
          default: resultado = 0;
        }
        
        // Insertar en el nuevo servicio usando POST
        await axios.post(`http://localhost:${nuevoService.port}/${nuevaOperacion}`, {
          dato_a,
          dato_b
        });
        
        // Eliminar del servicio anterior
        const antiguoService = services[editingOperation.tipo_operacion];
        const urlDelete = `http://localhost:${antiguoService.port}/${editingOperation.tipo_operacion}/${editingOperation.id}${source ? `?source=${source}` : ''}`;
        await axios.delete(urlDelete);
        
        toast.success('Operación cambiada y actualizada');
      } else {
        // Solo actualizar en el mismo servicio
        const service = services[nuevaOperacion];
        const url = `http://localhost:${service.port}/${nuevaOperacion}/${editingOperation.id}${source ? `?source=${source}` : ''}`;
        await axios.put(url, { dato_a, dato_b });
        toast.success('Operación actualizada');
      }
      
      closeEditModal();
      loadAllHistories();
    } catch (error) {
      console.error('Error updating operation:', error);
      toast.error('Error al actualizar la operación');
    }
  };

  const deleteOperation = async (id, serviceName) => {
    try {
      const service = services[serviceName];
      const op = (histories[serviceName] || []).find(o => (o.id === id));
      const source = op?.source;
      const url = `http://localhost:${service.port}/${serviceName}/${id}${source ? `?source=${source}` : ''}`;
      await axios.delete(url);
      
      toast.success('Operación eliminada');
      loadAllHistories();
    } catch (error) {
      console.error('Error deleting operation:', error);
      toast.error('Error al eliminar la operación');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('es-ES');
  };

  const getOperationSymbol = (operation) => {
    const symbols = {
      suma: '+',
      resta: '-',
      multiplicacion: '×',
      division: '÷'
    };
    return symbols[operation] || operation;
  };

  const getOperationColor = (operation) => {
    const colors = {
      suma: 'success',
      resta: 'warning',
      multiplicacion: 'info',
      division: 'danger'
    };
    return colors[operation] || 'secondary';
  };

  return (
    <Card className="history-section">
      <Card.Header>
        <div className="d-flex justify-content-between align-items-center">
          <h4>📊 Historial de Operaciones</h4>
          <Button 
            variant="outline-primary" 
            size="sm" 
            onClick={loadAllHistories}
            disabled={loading}
          >
            {loading ? <Spinner animation="border" size="sm" /> : '🔄 Actualizar'}
          </Button>
        </div>
      </Card.Header>
      <Card.Body>
        <Row className="mb-3">
          {Object.entries(services).map(([key, service]) => (
            <Col key={key}>
              <Button
                variant={activeTab === key ? 'primary' : 'outline-primary'}
                onClick={() => setActiveTab(key)}
                className="w-100"
              >
                {service.name}
                <Badge bg="light" text="dark" className="ms-2">
                  {histories[key]?.length || 0}
                </Badge>
              </Button>
            </Col>
          ))}
        </Row>

        {loading ? (
          <div className="text-center">
            <Spinner animation="border" />
            <p>Cargando historial...</p>
          </div>
        ) : (
          <div>
            {histories[activeTab]?.length === 0 ? (
              <Alert variant="info">
                No hay operaciones registradas para {services[activeTab].name}
              </Alert>
            ) : (
              <Table responsive striped hover>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Operación</th>
                    <th>Dato A</th>
                    <th>Dato B</th>
                    <th>Resultado</th>
                    <th>Fecha</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {histories[activeTab]?.map((operation, index) => (
                    <tr key={operation.id || index}>
                      <td>{operation.id || 'N/A'}</td>
                      <td>
                        <Badge bg={getOperationColor(operation.tipo_operacion)}>
                          {getOperationSymbol(operation.tipo_operacion)}
                        </Badge>
                      </td>
                      <td>{operation.dato_a}</td>
                      <td>{operation.dato_b}</td>
                      <td>
                        <strong className="text-success">
                          {operation.resultado}
                        </strong>
                      </td>
                      <td>{formatDate(operation.fecha)}</td>
                      <td>
                        <div className="d-flex gap-1">
                          <Button
                            variant="outline-info"
                            size="sm"
                            onClick={() => openEditModal(operation)}
                          >
                            ✏️ Editar
                          </Button>
                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => deleteOperation(operation.id, activeTab)}
                          >
                            🗑️ Eliminar
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </div>
        )}

        <div className="mt-3">
          <small className="text-muted">
            💡 <strong>CRUD Completo:</strong> Puedes ver, crear, actualizar y eliminar operaciones.
            Las operaciones se guardan en ambas bases de datos (MySQL + MongoDB) para máxima resilencia.
          </small>
        </div>
      </Card.Body>

      {/* Modal de Edición */}
      <Modal show={editingOperation !== null} onHide={closeEditModal}>
        <Modal.Header closeButton>
          <Modal.Title>✏️ Editar Operación</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {editingOperation && (
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Tipo de Operación</Form.Label>
                <Form.Select
                  value={editFormData.tipo_operacion}
                  onChange={(e) => setEditFormData({ ...editFormData, tipo_operacion: e.target.value })}
                >
                  <option value="suma">Suma (+)</option>
                  <option value="resta">Resta (-)</option>
                  <option value="multiplicacion">Multiplicación (×)</option>
                  <option value="division">División (÷)</option>
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Primer Número (A)</Form.Label>
                <Form.Control
                  type="number"
                  step="any"
                  value={editFormData.dato_a}
                  onChange={(e) => setEditFormData({ ...editFormData, dato_a: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Segundo Número (B)</Form.Label>
                <Form.Control
                  type="number"
                  step="any"
                  value={editFormData.dato_b}
                  onChange={(e) => setEditFormData({ ...editFormData, dato_b: e.target.value })}
                />
              </Form.Group>
              {editFormData.dato_a && editFormData.dato_b && !isNaN(parseFloat(editFormData.dato_a)) && !isNaN(parseFloat(editFormData.dato_b)) && (
                <Alert variant="success">
                  <strong>Nuevo resultado:</strong> {
                    editFormData.tipo_operacion === 'suma' ? parseFloat(editFormData.dato_a) + parseFloat(editFormData.dato_b) :
                    editFormData.tipo_operacion === 'resta' ? parseFloat(editFormData.dato_a) - parseFloat(editFormData.dato_b) :
                    editFormData.tipo_operacion === 'multiplicacion' ? parseFloat(editFormData.dato_a) * parseFloat(editFormData.dato_b) :
                    parseFloat(editFormData.dato_b) !== 0 ? parseFloat(editFormData.dato_a) / parseFloat(editFormData.dato_b) : 'Error: División por cero'
                  }
                </Alert>
              )}
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeEditModal}>
            Cancelar
          </Button>
          <Button variant="primary" onClick={updateOperation}>
            Guardar Cambios
          </Button>
        </Modal.Footer>
      </Modal>
    </Card>
  );
};

export default History;



