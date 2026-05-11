import React, { useState, useEffect, useRef } from 'react';
import { Container, Row, Col, Table, Button, Form, Card, Badge, Alert, Modal, Spinner } from 'react-bootstrap';
import { useCart } from '../../contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Cart.css';

function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const navigateAndScrollToTop = (path) => {
    window.scrollTo(0, 0);
    navigate(path);
  };
  
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    district: '',
    ward: '',
    note: '',
    paymentMethod: 'cod',
    discountCode: ''
  });
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [orderInfo, setOrderInfo] = useState(null);
  const orderInfoRef = useRef(null);

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      .custom-modal-backdrop {
        position: fixed !important;
        top: 0 !important;
        left: 0 !important;
        right: 0 !important;
        bottom: 0 !important;
        background-color: rgba(0, 0, 0, 0.8) !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        z-index: 999999 !important;
      }
      
      .custom-modal {
        background-color: white !important;
        border-radius: 8px !important;
        width: 90% !important;
        max-width: 600px !important;
        max-height: 90vh !important;
        overflow: auto !important;
        position: relative !important;
        padding: 20px !important;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5) !important;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  useEffect(() => {
    if (orderInfo) {
      console.log('OrderInfo updated, showing modal:', orderInfo);
      setTimeout(() => {
        setShowSuccessModal(true);
        console.log('Modal hiện đã được hiển thị sau khi orderInfo thay đổi');
      }, 50);
    }
  }, [orderInfo]);
  useEffect(() => {
    if (currentUser) {
      setFormData(prev => ({
        ...prev,
        fullName: currentUser.name || '',
        phone: currentUser.phone || '',
        email: currentUser.email || ''
      }));
    }
  }, [currentUser]);

  const calculateTotal = () => {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    return subtotal - discountAmount;
  };

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity > 0) {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleApplyDiscount = () => {
    
    if (formData.discountCode === '30/04/1975') {
      setDiscountAmount(calculateTotal() * 0.1);
      setDiscountApplied(true);
    } else if (formData.discountCode === '01/05/1975') {
      setDiscountAmount(calculateTotal() * 0.1);
      setDiscountApplied(true);
    } else {
      setDiscountAmount(0);
      setDiscountApplied(false);
    }
  };

  const handleCheckout = async (e) => {
    if (e) {
      e.preventDefault();
    }
    
    console.log('Checkout process started');
    
    try {
      setIsSubmitting(true);
      setError('');
      setValidationErrors({});
      
    
      const errors = {};
      
      if (!formData.fullName.trim()) {
        errors.fullName = 'Vui lòng nhập họ tên';
      }
      
      if (!formData.phone.trim()) {
        errors.phone = 'Vui lòng nhập số điện thoại';
      }
      
      if (!formData.email.trim()) {
        errors.email = 'Vui lòng nhập email';
      }
      
      if (!formData.address.trim()) {
        errors.address = 'Vui lòng nhập địa chỉ cụ thể';
      }
      
      if (!formData.city) {
        errors.city = 'Vui lòng chọn tỉnh/thành phố';
      }
      
      if (!formData.district) {
        errors.district = 'Vui lòng chọn quận/huyện';
      }
      
      if (!formData.ward) {
        errors.ward = 'Vui lòng chọn phường/xã';
      }
      
      if (Object.keys(errors).length > 0) {
        setValidationErrors(errors);
        setIsSubmitting(false);
        return;
      }
      let customerId = null;
      
      if (!currentUser) {
        try {
          const customerData = {
            name: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            address: `${formData.address}, ${formData.ward}, ${formData.district}, ${formData.city}`,
            gender: "Khác", 
            birthday: new Date("2000-01-01").toISOString() 
          };
          
          console.log('Gửi dữ liệu khách hàng:', JSON.stringify(customerData));
          
          const customerResponse = await fetch('http://localhost:3000/api/customers', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(customerData)
          });
          
          if (!customerResponse.ok) {
            const customerError = await customerResponse.json().catch(() => ({}));
            console.error('Lỗi API khách hàng:', customerError);
            setError('Không thể tạo thông tin khách hàng. Vui lòng thử lại sau.');
            setIsSubmitting(false);
            return;
          }
          
          const customerResult = await customerResponse.json();
          customerId = customerResult._id;
          console.log('Đã tạo khách hàng mới với ID:', customerId);
        } catch (customerError) {
          console.error('Lỗi khi tạo khách hàng:', customerError);
          setError('Không thể tạo thông tin khách hàng. Vui lòng thử lại sau.');
          setIsSubmitting(false);
          return;
        }
      }
      
      const orderData = {
        user: currentUser ? currentUser._id : "65456dc7ac263b8342b21aad", 
        customer: currentUser ? currentUser._id : customerId, 
        products: cart.map(item => ({
          id: parseInt(item.id) || 1, 
          name: item.name,
          price: item.price,
          image: item.image[0],
          qty: item.quantity,
          size: item.size 
        })),
        totalPrice: calculateTotal(),
        shippingAddress: `${formData.address}, ${formData.ward}, ${formData.district}, ${formData.city}`,
        paymentMethod: formData.paymentMethod,
        status: "Pending"
      };
      
      console.log('Sending order data:', JSON.stringify(orderData));
      const response = await fetch('http://localhost:3000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(orderData)
      });
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Server response:', errorData);
        throw new Error(errorData.message || 'Có lỗi xảy ra khi đặt hàng. Vui lòng thử lại sau.');
      }
      
      const orderResult = await response.json();
      console.log('Order created successfully:', orderResult);
      clearCart();
      
      orderInfoRef.current = orderResult;
      setOrderInfo(orderResult);
      console.log('Setting order info:', orderResult);
      
      const modalContainer = document.createElement('div');
      modalContainer.id = 'success-order-modal-container';
      modalContainer.style.position = 'fixed';
      modalContainer.style.top = '0';
      modalContainer.style.left = '0';
      modalContainer.style.width = '100%';
      modalContainer.style.height = '100%';
      modalContainer.style.backgroundColor = 'rgba(0,0,0,0.8)';
      modalContainer.style.display = 'flex';
      modalContainer.style.alignItems = 'center';
      modalContainer.style.justifyContent = 'center';
      modalContainer.style.zIndex = '9999999';
      
      const modalContent = document.createElement('div');
      modalContent.style.backgroundColor = 'white';
      modalContent.style.padding = '20px';
      modalContent.style.borderRadius = '8px';
      modalContent.style.maxWidth = '600px';
      modalContent.style.width = '90%';
      
      modalContent.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #dee2e6; padding-bottom: 10px; margin-bottom: 15px;">
          <h4 style="margin: 0;">Đặt hàng thành công</h4>
          <button id="close-success-modal" style="border: none; background: transparent; font-size: 1.5rem; cursor: pointer;">&times;</button>
        </div>
        
        <div style="text-align: center; margin-bottom: 20px;">
          <i class="fas fa-check-circle" style="color: #28a745; font-size: 3rem;"></i>
          <h4 style="margin-top: 15px;">Cảm ơn bạn đã đặt hàng!</h4>
          <p>Đơn hàng của bạn đã được ghi nhận. Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.</p>
        </div>
        
        <div style="text-align: left; margin-top: 20px;">
          <div style="border: 1px solid #dee2e6; padding: 15px; border-radius: 4px; background-color: #f8f9fa;">
            <h5 style="margin-bottom: 15px;">Thông tin đơn hàng:</h5>
            <p><strong>Mã đơn hàng:</strong> ${orderResult._id}</p>
            <p><strong>Tổng tiền:</strong> ${orderResult.totalPrice?.toLocaleString() || calculateTotal().toLocaleString()} VNĐ</p>
            <p><strong>Phương thức thanh toán:</strong> ${orderResult.paymentMethod === 'cod' ? 'Thanh toán khi nhận hàng' : 
              orderResult.paymentMethod === 'bank' ? 'Chuyển khoản ngân hàng' : 'Ví điện tử'}</p>
            <p><strong>Người nhận:</strong> ${formData.fullName}</p>
            <p><strong>Địa chỉ giao hàng:</strong> ${formData.address}, ${formData.ward}, ${formData.district}, ${formData.city}</p>
          </div>
          
          ${!currentUser ? `
          <div style="margin-top: 15px; padding: 10px 15px; background-color: #cff4fc; border: 1px solid #b6effb; border-radius: 4px; color: #055160;">
            Bạn có thể tạo tài khoản để theo dõi đơn hàng dễ dàng hơn và nhận được các ưu đãi đặc biệt!
          </div>
          ` : ''}
        </div>
        
        <div style="border-top: 1px solid #dee2e6; padding-top: 15px; margin-top: 20px; display: flex; justify-content: flex-end; gap: 10px;">
          ${currentUser ? 
            `<button id="view-orders-btn" class="btn-primary">Xem đơn hàng</button>` : 
            `<button id="create-account-btn" class="btn-primary">Tạo tài khoản</button>`
          }
          <button id="continue-shopping-btn" class="btn-outline">Tiếp tục mua sắm</button>
        </div>
      `;
      
      const style = document.createElement('style');
      style.textContent = `
        .btn-primary {
          background-color: #0d6efd;
          color: white;
          border: 1px solid #0d6efd;
          padding: 8px 16px;
          border-radius: 4px;
          cursor: pointer;
        }
        
        .btn-outline {
          background-color: white;
          color: #0d6efd;
          border: 1px solid #0d6efd;
          padding: 8px 16px;
          border-radius: 4px;
          cursor: pointer;
        }
      `;
      
      document.head.appendChild(style);
      modalContainer.appendChild(modalContent);
      document.body.appendChild(modalContainer);
      document.body.style.overflow = 'hidden';
   
      setTimeout(() => {
        const closeBtn = document.getElementById('close-success-modal');
        const viewOrdersBtn = document.getElementById('view-orders-btn');
        const createAccountBtn = document.getElementById('create-account-btn');
        const continueShoppingBtn = document.getElementById('continue-shopping-btn');
        
        const closeModal = () => {
          document.body.removeChild(modalContainer);
          document.body.style.overflow = 'auto';
        };
        
        if (closeBtn) {
          closeBtn.addEventListener('click', () => {
            closeModal();
            if (currentUser) {
              navigateAndScrollToTop('/HistoryOrder');
            } else {
              navigateAndScrollToTop('/');
            }
          });
        }
        
        if (viewOrdersBtn) {
          viewOrdersBtn.addEventListener('click', () => {
            closeModal();
            navigateAndScrollToTop('/HistoryOrder');
          });
        }
        
        if (createAccountBtn) {
          createAccountBtn.addEventListener('click', () => {
            closeModal();
            navigateAndScrollToTop('/register');
          });
        }
        
        if (continueShoppingBtn) {
          continueShoppingBtn.addEventListener('click', () => {
            closeModal();
            navigateAndScrollToTop('/');
          });
        }
      }, 100);
      
      window.setTimeout(() => {
        console.log('Hiển thị modal sau timeout nhưng không hiển thị model');
        setShowSuccessModal(true);
        document.body.style.overflow = 'hidden';
      }, 100);
      
      console.log('Modal visibility set to:', true);
      
    } catch (err) {
      setError(err.message || 'Có lỗi xảy ra khi đặt hàng');
      console.error('Error creating order:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSuccessModalClose = () => {
    console.log('Closing modal, current state:', showSuccessModal);
    setShowSuccessModal(false);
    document.body.style.overflow = 'auto'; 
    console.log('Modal state after closing:', false);
    redirectAfterOrder();
  };
  
  const redirectAfterOrder = () => {
    if (currentUser) {
      navigateAndScrollToTop('/HistoryOrder');
    } else {
      navigateAndScrollToTop('/');
    }
  };

  if (cart.length === 0) {
    return (
      <Container className="my-5">
        <Card className="text-center py-5">
          <Card.Body>
            <Card.Title as="h2" className="mb-4">Giỏ hàng trống</Card.Title>
            <Card.Text className="mb-4">Bạn chưa có sản phẩm nào trong giỏ hàng</Card.Text>
            <Button variant="primary" onClick={() => navigateAndScrollToTop('/')}>
              Tiếp tục mua sắm
            </Button>
          </Card.Body>
        </Card>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <h2 className="mb-4">Giỏ hàng của bạn</h2>
      {error && <Alert variant="danger" className="alert-danger">{error}</Alert>}
      <Card className="shadow-sm">
        <Card.Body>
          <Table responsive hover className="mb-0">
            <thead>
              <tr>
                <th>Sản phẩm</th>
                <th>Size</th>
                <th>Giá</th>
                <th>Số lượng</th>
                <th>Tổng</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.cartItemId}>
                  <td>
                    <div className="d-flex align-items-center">
                      <img
                        src={item.image[0]}
                        alt={item.name}
                        className="rounded me-3"
                        style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                      />
                      <div>
                        <h6 className="mb-0">{item.name}</h6>
                      </div>
                    </div>
                  </td>
                  <td className="align-middle">
                    <Badge bg="secondary">{item.size}</Badge>
                  </td>
                  <td className="align-middle">{item.price.toLocaleString()} VNĐ</td>
                  <td className="align-middle">
                    <div className="d-flex align-items-center" >
                      <Button
                        variant="outline-success"
                        size="sm"
                        onClick={() => handleQuantityChange(item.cartItemId, item.quantity - 1)}
                        className="px-2"
                      >
                        -
                      </Button>
                      <Form.Control
                        type="number"
                        value={item.quantity}
                        min="1"
                        className="mx-2 text-center"
                        style={{ width: '60px' ,height: '40px'}}
                        onChange={(e) => handleQuantityChange(item.cartItemId, parseInt(e.target.value))}
                      />
                      <Button
                        variant="outline-warning  "
                        size="sm"
                        onClick={() => handleQuantityChange(item.cartItemId, item.quantity + 1)}
                        className="px-2"
                      >
                        +
                      </Button>
                    </div>
                  </td>
                  <td className="align-middle">{(item.price * item.quantity).toLocaleString()} VNĐ</td>
                  <td className="align-middle">
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => removeFromCart(item.cartItemId)}
                    >
                      <i className="fas fa-trash"></i>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Row className="mt-4">
        <Col md={8}>
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <Card.Title className="mb-4">Thông tin đặt hàng</Card.Title>
              <Form onSubmit={(e) => {
                e.preventDefault();
                console.log('Form submitted');
                handleCheckout(e);
              }}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Họ và tên</Form.Label>
                      <Form.Control
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required
                        isInvalid={!!validationErrors.fullName}
                      />
                      {validationErrors.fullName && (
                        <Form.Control.Feedback type="invalid">
                          {validationErrors.fullName}
                        </Form.Control.Feedback>
                      )}
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Số điện thoại</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        isInvalid={!!validationErrors.phone}
                      />
                      {validationErrors.phone && (
                        <Form.Control.Feedback type="invalid">
                          {validationErrors.phone}
                        </Form.Control.Feedback>
                      )}
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    isInvalid={!!validationErrors.email}
                  />
                  {validationErrors.email && (
                    <Form.Control.Feedback type="invalid">
                      {validationErrors.email}
                    </Form.Control.Feedback>
                  )}
                </Form.Group>

                <Row>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Tỉnh/Thành phố</Form.Label>
                      <Form.Select
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        isInvalid={!!validationErrors.city}
                      >
                        <option key="city-default" value="">Chọn tỉnh/thành phố</option>
                        <option key="city-hanoi" value="Hà Nội">Hà Nội</option>
                        <option key="city-hcm" value=" TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                      </Form.Select>
                      {validationErrors.city && (
                        <Form.Control.Feedback type="invalid">
                          {validationErrors.city}
                        </Form.Control.Feedback>
                      )}
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Quận/Huyện</Form.Label>
                      <Form.Select
                        name="district"
                        value={formData.district}
                        onChange={handleInputChange}
                        required
                        isInvalid={!!validationErrors.district}
                      >
                        <option key="district-default" value="">Chọn quận/huyện</option>
                        <option value="Bình thạnh">Bình thạnh</option>
                        <option value="Bình Tân">Bình Tân</option>
                        <option value="Bình Trị Đông A">Bình Trị Đông A</option>
                        <option value="Bình Trị Đông B">Bình Trị Đông B</option>
                        <option value="Gò Vấp">Gò Vấp</option>
                        <option value="Phú Nhuận">Phú Nhuận</option>
                        <option value="Tân Bình">Tân Bình</option>
                        <option value="Tân Phú">Tân Phú</option>
                        <option value="Thủ Đức">Thủ Đức</option>
                      </Form.Select>
                      {validationErrors.district && (
                        <Form.Control.Feedback type="invalid">
                          {validationErrors.district}
                        </Form.Control.Feedback>
                      )}
                    </Form.Group>
                  </Col>
                  <Col md={4}>
                    <Form.Group className="mb-3">
                      <Form.Label>Phường/Xã</Form.Label>
                      <Form.Select
                        name="ward"
                        value={formData.ward}
                        onChange={handleInputChange}
                        required
                        isInvalid={!!validationErrors.ward}
                      >
                        <option key="ward-default" value="">Chọn phường/xã</option>
                        <option value="Phường 6">Phường 6</option>
                        <option value="Phường 8">Phường 8</option>
                        <option value="Phường 9">Phường 9</option>
                        <option value="Phường 10">Phường 10</option>
                        <option value="Phường 11">Phường 11</option>
                        <option value="Phường 12">Phường 12</option>
                      </Form.Select>
                      {validationErrors.ward && (
                        <Form.Control.Feedback type="invalid">
                          {validationErrors.ward}
                        </Form.Control.Feedback>
                      )}
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Địa chỉ cụ thể</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    isInvalid={!!validationErrors.address}
                  />
                  {validationErrors.address && (
                    <Form.Control.Feedback type="invalid">
                      {validationErrors.address}
                    </Form.Control.Feedback>
                  )}
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Ghi chú</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    name="note"
                    value={formData.note}
                    onChange={handleInputChange}
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold mb-3">Phương thức thanh toán</Form.Label>
                  <div className="payment-methods">
                    <Card 
                      className={`payment-method-card mb-3 ${formData.paymentMethod === 'cod' ? 'selected' : ''}`}
                      onClick={() => setFormData({...formData, paymentMethod: 'cod'})}
                    >
                      <Card.Body className="d-flex align-items-center">
                        <Form.Check
                          type="radio"
                          name="paymentMethod"
                          value="cod"
                          checked={formData.paymentMethod === 'cod'}
                          onChange={handleInputChange}
                          id="payment-cod"
                        />
                        <label htmlFor="payment-cod" className="ms-3 mb-0 d-flex align-items-center flex-grow-1">
                          <i className="fas fa-truck me-3 text-primary" style={{ fontSize: '24px' }}></i>
                          <div>
                            <div className="fw-bold">Thanh toán khi nhận hàng (COD)</div>
                            <small className="text-muted">Thanh toán bằng tiền mặt khi nhận được hàng</small>
                          </div>
                        </label>
                      </Card.Body>
                    </Card>

                    <Card 
                      className={`payment-method-card mb-3 ${formData.paymentMethod === 'bank' ? 'selected' : ''}`}
                      onClick={() => setFormData({...formData, paymentMethod: 'bank'})}
                    >
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <Form.Check
                            type="radio"
                            name="paymentMethod"
                            value="bank"
                            checked={formData.paymentMethod === 'bank'}
                            onChange={handleInputChange}
                            id="payment-bank"
                          />
                          <label htmlFor="payment-bank" className="ms-3 mb-0 d-flex align-items-center flex-grow-1">
                            <i className="fas fa-university me-3 text-primary" style={{ fontSize: '24px' }}></i>
                            <div>
                              <div className="fw-bold">Chuyển khoản ngân hàng</div>
                              <small className="text-muted">Chuyển khoản trực tiếp đến tài khoản của chúng tôi</small>
                            </div>
                          </label>
                        </div>
                        
                        {formData.paymentMethod === 'bank' && (
                          <div className="bank-info mt-3">
                            <Card className="border-light bg-light">
                              <Card.Body>
                                <Row>
                                  <Col md={6}><div className="text-center mb-2">
                                  <img 
                                    src="../img/0RjU6dZ7wmKbXNpB--thumb.png" 
                                    alt="Thông tin ngân hàng" 
                                    className="img-fluid" 
                                    style={{maxHeight: '200px', objectFit: 'contain'}}
                                  />
                                </div></Col>
                                  <Col md={6}>
                                  <div className="bank-details mt-2">
                                  <p className="mb-1"><strong>Ngân hàng:</strong> PVcombank</p>
                                  <p className="mb-1"><strong>Số tài khoản:</strong> 5174 5488 XXXX XXXX</p>
                                  <p className="mb-1"><strong>Chủ tài khoản:</strong> JEWELRY LUXURIA</p>
                                  <p className="mb-0"><strong>Nội dung chuyển khoản:</strong> [Họ tên] thanh toán đơn hàng</p>
                                </div></Col>
                                </Row>
                              </Card.Body>
                            </Card>
                          </div>
                        )}
                      </Card.Body>
                    </Card>

                    <Card 
                      className={`payment-method-card ${formData.paymentMethod === 'ewallet' ? 'selected' : ''}`}
                      onClick={() => setFormData({...formData, paymentMethod: 'ewallet'})}
                    >
                      <Card.Body>
                        <div className="d-flex align-items-center">
                          <Form.Check
                            type="radio"
                            name="paymentMethod"
                            value="ewallet"
                            checked={formData.paymentMethod === 'ewallet'}
                            onChange={handleInputChange}
                            id="payment-ewallet"
                          />
                          <label htmlFor="payment-ewallet" className="ms-3 mb-0 d-flex align-items-center flex-grow-1">
                            <i className="fas fa-wallet me-3 text-primary" style={{ fontSize: '24px' }}></i>
                            <div>
                              <div className="fw-bold">Ví điện tử</div>
                              <small className="text-muted">Thanh toán qua MoMo, ZaloPay, ShopeePay, VNPay...</small>
                            </div>
                          </label>
                        </div>
                        
                       
                        {formData.paymentMethod === 'ewallet' && (
                          <div className="ewallet-info mt-3">
                            <Card className="border-light bg-light">
                              <Card.Body className="text-center">
                                <h6 className="mb-3">Quét mã QR để thanh toán qua MoMo</h6>
                                <img 
                                  src="../img/Screenshot_20240522_234040_MoMo.jpg" 
                                  alt="MoMo QR Code" 
                                  className="img-fluid mb-3"
                                  style={{maxHeight: '250px', objectFit: 'contain'}}
                                />
                                <p className="mb-0 text-muted small">Sau khi thanh toán thành công, đơn hàng của bạn sẽ được xử lý</p>
                              </Card.Body>
                            </Card>
                          </div>
                        )}
                      </Card.Body>
                    </Card>
                  </div>
                </Form.Group>
                <Button variant="primary" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? <Spinner animation="border" size="sm" /> : 'Đặt hàng'}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="shadow-sm mb-4">
            <Card.Body>
              <Card.Title className="mb-3">Mã giảm giá</Card.Title>
              <Form.Group className="mb-3">
                <div className="d-flex">
                  <Form.Control
                    type="text"
                    placeholder="Nhập mã giảm giá"
                    name="discountCode"
                    value={formData.discountCode}
                    style={{width: '250px', height: '45px'}} 
                    onChange={handleInputChange}
                  />
                  <Button variant="outline-primary" className="ms-2" onClick={handleApplyDiscount}>
                    Áp dụng
                  </Button>
                </div>
              </Form.Group>
              {discountApplied && (
                <Alert variant="success" className="mt-2">
                  Mã giảm giá đã được áp dụng!
                </Alert>
              )}
            </Card.Body>
          </Card>

          <Card className="shadow-sm">
            <Card.Body>
              <Card.Title className="mb-3">Tổng cộng</Card.Title>
              <div className="d-flex justify-content-between mb-2">
                <span>Tạm tính:</span>
                <span>{cart.reduce((total, item) => total + (item.price * item.quantity), 0).toLocaleString()} VNĐ</span>
              </div>
              {discountAmount > 0 && (
                <div>
                <div className="d-flex justify-content-between mb-2 text-success">
                <span>Phần trăm giảm giá:</span>
                <span> 10%</span>
              </div>
                <div className="d-flex justify-content-between mb-2 text-success">
                  <span> Tiền giảm giá:</span>
                  <span>-{discountAmount.toLocaleString()} VNĐ</span>
                </div>
                </div>
              )}
              <div className="d-flex justify-content-between mb-3">
                <span>Phí vận chuyển:</span>
                <span>0 VNĐ</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <strong>Tổng tiền:</strong>
                <strong className="text-danger">{calculateTotal().toLocaleString()} VNĐ</strong>
              </div>
              <div className="d-grid gap-2">
                <Button 
                  variant="primary" 
                  size="lg" 
                  onClick={() => {
                    console.log('Order button clicked');
                    handleCheckout();
                  }}
                  disabled={isSubmitting || cart.length === 0}
                >
                  {isSubmitting ? <Spinner animation="border" size="sm" /> : 'Đặt hàng'}
                </Button>
                <Button variant="outline-secondary" onClick={clearCart}>
                  Xóa giỏ hàng
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      {showSuccessModal && (
        <div className="custom-modal-backdrop" 
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleSuccessModalClose();
            }
          }}
        >
          <div className="custom-modal" onClick={(e) => e.stopPropagation()}>
            <div className="custom-modal-header" style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid #dee2e6',
              paddingBottom: '10px',
              marginBottom: '15px'
            }}>
              <h4 style={{margin: 0}}>Đặt hàng thành công</h4>
              <button 
                onClick={handleSuccessModalClose} 
                style={{
                  border: 'none',
                  background: 'transparent',
                  fontSize: '1.5rem',
                  cursor: 'pointer'
                }}
              >
                &times;
              </button>
            </div>
            
            <div className="custom-modal-body">
              <div className="text-center mb-4">
                <i className="fas fa-check-circle text-success" style={{ fontSize: '3rem' }}></i>
                <h4 className="mt-3">Cảm ơn bạn đã đặt hàng!</h4>
                <p>Đơn hàng của bạn đã được ghi nhận. Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.</p>
                
                <div className="order-details mt-4 text-start">
                  <div className="border p-3 bg-light rounded">
                    <h5 className="mb-3">Thông tin đơn hàng:</h5>
                    {orderInfo && (
                      <div>
                        <p><strong>Mã đơn hàng:</strong> {orderInfo._id}</p>
                        <p><strong>Tổng tiền:</strong> {orderInfo.totalPrice?.toLocaleString() || calculateTotal().toLocaleString()} VNĐ</p>
                        <p><strong>Phương thức thanh toán:</strong> {
                          orderInfo.paymentMethod === 'cod' ? 'Thanh toán khi nhận hàng' : 
                          orderInfo.paymentMethod === 'bank' ? 'Chuyển khoản ngân hàng' : 
                          'Ví điện tử'
                        }</p>
                        <p><strong>Người nhận:</strong> {formData.fullName}</p>
                        <p><strong>Địa chỉ giao hàng:</strong> {formData.address}, {formData.ward}, {formData.district}, {formData.city}</p>
                      </div>
                    )}
                  </div>
                </div>
                
                {!currentUser && (
                  <div className="alert alert-info mt-3">
                    Bạn có thể tạo tài khoản để theo dõi đơn hàng dễ dàng hơn
                  </div>
                )}
              </div>
            </div>
            
            <div className="custom-modal-footer" style={{
              borderTop: '1px solid #dee2e6',
              paddingTop: '15px',
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '10px'
            }}>
              {currentUser ? (
                <Button variant="primary" onClick={handleSuccessModalClose}>
                  Xem đơn hàng
                </Button>
              ) : (
                <Button variant="primary" onClick={() => navigateAndScrollToTop('/register')}>
                  Tạo tài khoản
                </Button>
              )}
              <Button variant="outline-primary" onClick={() => {
                setShowSuccessModal(false);
                redirectAfterOrder();
              }}>
                Tiếp tục mua sắm
              </Button>
            </div>
          </div>
        </div>
      )}

      <Modal 
        show={false} 
        onHide={handleSuccessModalClose} 
        centered
        backdrop="static"
        keyboard={false}
        style={{display: 'none'}}
      >
        <Modal.Header closeButton>
          <Modal.Title>Đặt hàng thành công</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="text-center mb-4">
            <i className="fas fa-check-circle text-success" style={{ fontSize: '3rem' }}></i>
            <h4 className="mt-3">Cảm ơn bạn đã đặt hàng!</h4>
            <p>Đơn hàng của bạn đã được ghi nhận. Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất.</p>
            
            <div className="order-details mt-4 text-start">
              <Alert variant="light" className="border">
                <h5 className="mb-3">Thông tin đơn hàng:</h5>
                {orderInfo && (
                  <div>
                    <p><strong>Mã đơn hàng:</strong> {orderInfo._id}</p>
                    <p><strong>Tổng tiền:</strong> {orderInfo.totalPrice?.toLocaleString() || calculateTotal().toLocaleString()} VNĐ</p>
                    <p><strong>Phương thức thanh toán:</strong> {
                      orderInfo.paymentMethod === 'cod' ? 'Thanh toán khi nhận hàng' : 
                      orderInfo.paymentMethod === 'bank' ? 'Chuyển khoản ngân hàng' : 
                      'Ví điện tử'
                    }</p>
                    <p><strong>Người nhận:</strong> {formData.fullName}</p>
                    <p><strong>Địa chỉ giao hàng:</strong> {formData.address}, {formData.ward}, {formData.district}, {formData.city}</p>
                  </div>
                )}
              </Alert>
            </div>
            
           
          </div>
        </Modal.Body>
        <Modal.Footer>
          {currentUser ? (
            <Button key="btn-view-order" variant="primary" onClick={handleSuccessModalClose}>
              Xem đơn hàng
            </Button>
          ) : (
            <Button key="btn-create-account" variant="primary" onClick={() => navigateAndScrollToTop('/register')}>
              Tạo tài khoản
            </Button>
          )}
          <Button key="btn-continue-shopping" variant="outline-primary" onClick={() => {
            setShowSuccessModal(false);
            redirectAfterOrder();
          }}>
            Tiếp tục mua sắm
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default Cart;