import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useAuth } from '../../contexts/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Profile.css';

function Profile() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  useEffect(() => {
    if (currentUser) {
      setFormData({
        ...formData,
        name: currentUser.name || '',
        email: currentUser.email || '',
        phone: currentUser.phone || ''
      });
    }
  }, [currentUser]);

  if (!currentUser) {
    return (
     
        <Container className="py-5">
          <Alert variant="warning">
            <h4>Bạn cần đăng nhập để xem hồ sơ</h4>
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleInfoSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`http://localhost:3000/api/users/${currentUser._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone
        }),
      });

      if (!response.ok) {
        throw new Error('Không thể cập nhật thông tin');
      }

      const data = await response.json();
      setSuccess('Cập nhật thông tin thành công!');
      
      // Cập nhật thông tin người dùng trong localStorage hoặc context
      // Cần refresh trang hoặc cập nhật context
      
    } catch (error) {
      setError(error.message || 'Đã xảy ra lỗi khi cập nhật thông tin');
      console.error('Lỗi cập nhật thông tin:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    // Kiểm tra mật khẩu mới và xác nhận mật khẩu
    if (formData.newPassword !== formData.confirmPassword) {
      setError('Mật khẩu mới và xác nhận mật khẩu không khớp');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`http://localhost:3000/api/users/${currentUser._id}/change-password`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Không thể đổi mật khẩu');
      }

      setSuccess('Đổi mật khẩu thành công!');
      setFormData({
        ...formData,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      
    } catch (error) {
      setError(error.message || 'Đã xảy ra lỗi khi đổi mật khẩu');
      console.error('Lỗi đổi mật khẩu:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
  };

  return (
 
      <Container className="py-5">
        <h2 className="profile-title mb-4">Hồ sơ của tôi</h2>
        
        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}
        
        <Row>
          {/* Sidebar */}
          <Col lg={3} md={4} className="mb-4">
            <Card className="profile-sidebar">
              <Card.Body>
                <div className="text-center mb-4">
                  <div className="profile-avatar">
                    <i className="fa-solid fa-user"></i>
                  </div>
                  <h5 className="mt-3">{currentUser.name}</h5>
                  <p className="text-muted">{currentUser.email}</p>
                </div>
                
                <div className="profile-menu">
                  <div className="profile-menu-item active">
                    <i className="fa-solid fa-user-pen me-2"></i>
                    Thông tin cá nhân
                  </div>
                  <Link to="/HistoryOrder" className="profile-menu-item">
                    <i className="fa-solid fa-box me-2"></i>
                    Lịch sử đơn hàng
                  </Link>
                  <div className="profile-menu-item" onClick={handleLogout}>
                    <i className="fa-solid fa-arrow-right-from-bracket me-2"></i>
                    Đăng xuất
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
          
          {/* Main Content */}
          <Col lg={9} md={8}>
            <Card className="mb-4">
              <Card.Header className="bg-white">
                <h4 className="mb-0">Thông tin cá nhân</h4>
              </Card.Header>
              <Card.Body>
                <Form onSubmit={handleInfoSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Họ và tên</Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                  
                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                  
                  <Form.Group className="mb-3">
                    <Form.Label>Số điện thoại</Form.Label>
                    <Form.Control
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                  
                  <Button 
                    variant="primary" 
                    type="submit" 
                    className="mt-2"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          role="status"
                          aria-hidden="true"
                        />
                        <span className="ms-2">Đang xử lý...</span>
                      </>
                    ) : (
                      'Cập nhật thông tin'
                    )}
                  </Button>
                </Form>
              </Card.Body>
            </Card>
            
            <Card>
              <Card.Header className="bg-white">
                <h4 className="mb-0">Đổi mật khẩu</h4>
              </Card.Header>
              <Card.Body>
                <Form onSubmit={handlePasswordSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Mật khẩu hiện tại</Form.Label>
                    <Form.Control
                      type="password"
                      name="currentPassword"
                      value={formData.currentPassword}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                  
                  <Form.Group className="mb-3">
                    <Form.Label>Mật khẩu mới</Form.Label>
                    <Form.Control
                      type="password"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                  
                  <Form.Group className="mb-3">
                    <Form.Label>Xác nhận mật khẩu mới</Form.Label>
                    <Form.Control
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                  
                  <Button 
                    variant="primary" 
                    type="submit" 
                    className="mt-2"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          role="status"
                          aria-hidden="true"
                        />
                        <span className="ms-2">Đang xử lý...</span>
                      </>
                    ) : (
                      'Đổi mật khẩu'
                    )}
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

  );
}

export default Profile; 