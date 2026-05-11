import React, { useState, useEffect } from 'react';
import { Container, Table, Card, Badge, Spinner, Alert, Button, Modal, Row, Col, Toast } from 'react-bootstrap';
import { useAuth } from '../../contexts/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './HistoryOrder.css';

function HistoryOrder() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVariant, setToastVariant] = useState('success');

  useEffect(() => {
    const fetchOrders = async () => {
      if (!currentUser) {
        setLoading(false);
        return;
      }

      try {
        console.log('Đang tải đơn hàng cho người dùng:', currentUser._id);
        const response = await fetch(`http://localhost:3000/api/orders/user/${currentUser._id}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'include',
        });

        console.log('Trạng thái response:', response.status);
        
        if (response.status === 401) {
          await logout();
          setToastVariant('warning');
          setToastMessage('Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại');
          setShowToast(true);
          navigate('/Login', { state: { from: location.pathname } });
          return;
        }
        
        if (!response.ok) {
          const errorText = await response.text();
          console.error('Nội dung lỗi từ server:', errorText);
          throw new Error(`Không thể tải lịch sử đơn hàng: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        console.log('Dữ liệu đơn hàng nhận được:', data);
        setOrders(data);
      } catch (error) {
        console.error('Lỗi khi tải lịch sử đơn hàng:', error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [currentUser, logout, navigate, location.pathname]);

  const handleViewDetail = (order) => {
    setSelectedOrder(order);
    setShowDetailModal(true);
  };

  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return <Badge bg="warning">Chờ xác nhận</Badge>;
      case 'processing':
        return <Badge bg="info">Đang xử lý</Badge>;
      case 'shipped':
        return <Badge bg="primary">Đang giao hàng</Badge>;
      case 'delivered':
        return <Badge bg="success">Đã giao hàng</Badge>;
      case 'cancelled':
        return <Badge bg="danger">Đã hủy</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const handleCancelOrder = async () => {
    if (!selectedOrder) return;
    
    setCancelLoading(true);
    try {
      const response = await fetch(`http://localhost:3000/api/orders/${selectedOrder._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: 'cancelled' }),
        credentials: 'include',
      });

      if (response.status === 401) {
        await logout();
        setToastVariant('warning');
        setToastMessage('Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại');
        setShowToast(true);
        setShowCancelModal(false);
        navigate('/Login', { state: { from: location.pathname } });
        return;
      }

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Không thể hủy đơn hàng: ${response.status} ${response.statusText}`);
      }
      setOrders(orders.map(order => 
        order._id === selectedOrder._id ? {...order, status: 'cancelled'} : order
      ));
      setSelectedOrder({...selectedOrder, status: 'cancelled'});

      setToastVariant('success');
      setToastMessage('Đơn hàng đã được hủy thành công');
      setShowToast(true);

      setShowCancelModal(false);
    } catch (error) {
      console.error('Lỗi khi hủy đơn hàng:', error);
      setToastVariant('danger');
      setToastMessage(error.message);
      setShowToast(true);
    } finally {
      setCancelLoading(false);
    }
  };

  if (!currentUser) {
    return (
      <Container className="py-5">
        <Alert variant="warning">
          <h4>Bạn cần đăng nhập để xem lịch sử đơn hàng</h4>
          <div className="mt-3">
            <Link 
              to="/Login" 
              state={{ from: location.pathname }}
              className="btn btn-primary"
            >
              Đăng nhập ngay
            </Link>
          </div>
        </Alert>
      </Container>
    );
  }

  return (
    <React.Fragment>
      <Container className="py-5">
        <Card className="shadow">
          <Card.Header className="bg-white py-3">
            <h2 className="mb-0 history-order-title">Lịch sử đơn hàng</h2>
          </Card.Header>
          <Card.Body>
            {loading ? (
              <div className="text-center py-5">
                <Spinner animation="border" variant="primary" />
                <p className="mt-3">Đang tải lịch sử đơn hàng...</p>
              </div>
            ) : error ? (
              <Alert variant="danger">{error}</Alert>
            ) : orders.length === 0 ? (
              <Alert variant="info">
                <p className="mb-0">Bạn chưa có đơn hàng nào. Hãy mua sắm ngay!</p>
                <div className="mt-3">
                  <Link to="/Product/Trang sức/Nhẫn" className="btn btn-outline-primary">Xem sản phẩm</Link>
                </div>
              </Alert>
            ) : (
              <div className="table-responsive">
                <Table hover className="order-history-table align-middle">
                  <thead>
                    <tr>
                      <th>Mã đơn hàng</th>
                      <th>Ngày đặt</th>
                      <th>Tổng tiền</th>
                      <th>Trạng thái</th>
                      <th className="text-center">Tùy chọn</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order._id}>
                        <td className="text-nowrap">{order._id.substring(0, 8)}...</td>
                        <td className="text-nowrap">{formatDate(order.createdAt)}</td>
                        <td className="text-nowrap fw-semibold">{order.totalPrice?.toLocaleString()} VNĐ</td>
                        <td>{getStatusBadge(order.status)}</td>
                        <td className="text-center">
                          <Button 
                            variant="outline-primary" 
                            size="sm"
                            className="me-2"
                            onClick={() => handleViewDetail(order)}
                          >
                            Xem chi tiết
                          </Button>
                          {order.status.toLowerCase() === 'pending' && (
                            <Button 
                              variant="outline-danger" 
                              size="sm"
                              onClick={() => {
                                setSelectedOrder(order);
                                setShowCancelModal(true);
                              }}
                            >
                              Hủy đơn
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
            )}
          </Card.Body>
        </Card>

        <Modal 
          show={showDetailModal} 
          onHide={() => setShowDetailModal(false)}
          size="lg"
          centered
        >
          <Modal.Header closeButton className="border-bottom">
            <Modal.Title>Chi tiết đơn hàng</Modal.Title>
          </Modal.Header>
          <Modal.Body className="p-4">
            {selectedOrder && (
              <div className="order-detail">
                <div className="order-info mb-4">
                  <h5 className="section-title">Thông tin đơn hàng</h5>
                  <Row>
                    <Col md={6}>
                      <div className="info-grid">
                        <div className="info-row">
                          <span className="info-label">Mã đơn hàng:</span>
                          <span className="info-value">{selectedOrder._id}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-label">Ngày đặt:</span>
                          <span className="info-value">{formatDate(selectedOrder.createdAt)}</span>
                        </div>
                        <div className="info-row">
                          <span className="info-label">Trạng thái:</span>
                          <span className="info-value">{getStatusBadge(selectedOrder.status)}</span>
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="info-grid">
                        <div className="info-row">
                          <span className="info-label">Thanh toán:</span>
                          <span className="info-value">
                            {selectedOrder.paymentMethod === 'cod' ? 'Thanh toán khi nhận hàng' : 
                             selectedOrder.paymentMethod === 'bank' ? 'Chuyển khoản ngân hàng' : 
                             'Ví điện tử'}
                          </span>
                        </div>
                        <div className="info-row">
                          <span className="info-label">Địa chỉ:</span>
                          <span className="info-value">{selectedOrder.shippingAddress}</span>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </div>

                <div className="order-items mb-4">
                  <h5 className="section-title">Sản phẩm đã đặt</h5>
                  <div className="table-responsive">
                    <Table className="product-table">
                      <thead>
                        <tr>
                          <th style={{ width: '60px' }}>Ảnh</th>
                          <th>Sản phẩm</th>
                          <th>Giá</th>
                          <th>SL</th>
                          <th>Tổng</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedOrder.products.map((product, index) => (
                          <tr key={index}>
                            <td>
                              <img 
                                src={product.image} 
                                alt={product.name} 
                                className="product-img" 
                              />
                            </td>
                            <td>{product.name}</td>
                            <td>{product.price.toLocaleString()} VNĐ</td>
                            <td>{product.qty}</td>
                            <td className="fw-bold">{(product.price * product.qty).toLocaleString()} VNĐ</td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                </div>

                <div className="order-summary">
                  <div className="total-row">
                    <span className="total-label">Tổng thanh toán:</span>
                    <span className="total-value">{selectedOrder.totalPrice.toLocaleString()} VNĐ</span>
                  </div>
                </div>
              </div>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowDetailModal(false)}>
              Đóng
            </Button>
            {selectedOrder && selectedOrder.status.toLowerCase() === 'pending' && (
              <Button 
                variant="danger"
                onClick={() => {
                  setShowDetailModal(false);
                  setShowCancelModal(true);
                }}
              >
                Hủy đơn hàng
              </Button>
            )}
          </Modal.Footer>
        </Modal>
        
        <Modal
          show={showCancelModal}
          onHide={() => setShowCancelModal(false)}
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>Xác nhận hủy đơn hàng</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>Bạn có chắc chắn muốn hủy đơn hàng này?</p>
            <p className="text-danger"><small>Lưu ý: Hành động này không thể hoàn tác sau khi xác nhận.</small></p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowCancelModal(false)}>
              Không, Giữ lại
            </Button>
            <Button 
              variant="danger" 
              onClick={handleCancelOrder}
              disabled={cancelLoading}
            >
              {cancelLoading ? (
                <>
                  <Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-2" />
                  Đang xử lý...
                </>
              ) : 'Có, Hủy đơn hàng'}
            </Button>
          </Modal.Footer>
        </Modal>
        
        <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1050 }}>
          <Toast onClose={() => setShowToast(false)} show={showToast} delay={3000} autohide bg={toastVariant}>
            <Toast.Header>
              <strong className="me-auto">Thông báo</strong>
            </Toast.Header>
            <Toast.Body className={toastVariant === 'danger' ? 'text-white' : ''}>
              {toastMessage}
            </Toast.Body>
          </Toast>
        </div>
      </Container>
    </React.Fragment>
  );
}

export default HistoryOrder; 