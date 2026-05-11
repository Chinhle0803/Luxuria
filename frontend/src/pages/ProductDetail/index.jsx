import React, { useEffect, useState } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Button, Tabs, Tab, Accordion, Modal, Form, Card, Alert } from 'react-bootstrap';
import { AiFillStar } from 'react-icons/ai';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './detailsProduct.css';

import ProductCarousel from '../../components/Product/ProductCarousel';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { FaPen, FaTrash, FaShoppingCart, FaRegHeart, FaTruck, FaExchangeAlt, FaShieldAlt, FaMapMarkerAlt, FaUser } from 'react-icons/fa';
import 'leaflet/dist/leaflet.css';

const ProductDetail = () => {
  const location = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { currentUser } = useAuth();
  const [product, setProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [sizes, setSizes] = useState([]);
  const [selectedSize, setSelectedSize] = useState(null);
  const [mainImage, setMainImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSizeModal, setShowSizeModal] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [activeTab, setActiveTab] = useState('warranty');
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const [storeLocations, setStoreLocations] = useState([
    { id: 1, name: "PNJ Lê Văn Sỹ", address: "118 Lê Văn Sỹ, P.10, Q.Phú Nhuận, TP.HCM", phone: "(028) 3997 7777", position: [10.7942, 106.6781] },
    { id: 2, name: "PNJ Nguyễn Trãi", address: "341 Nguyễn Trãi, P.Nguyễn Cư Trinh, Q.1, TP.HCM", phone: "(028) 3920 2828", position: [10.7635, 106.6841] },
    { id: 3, name: "PNJ Diamond Plaza", address: "Tầng 1, Diamond Plaza, 34 Lê Duẩn, P.Bến Nghé, Q.1, TP.HCM", phone: "(028) 3822 7979", position: [10.7810, 106.7018] },
    { id: 4, name: "PNJ Vincom Đồng Khởi", address: "Tầng B1, 72 Lê Thánh Tôn, P.Bến Nghé, Q.1, TP.HCM", phone: "(028) 3827 2728", position: [10.7765, 106.7021] },
    { id: 5, name: "PNJ Aeon Mall Tân Phú", address: "Tầng 1, 30 Bờ Bao Tân Thắng, P.Sơn Kỳ, Q.Tân Phú, TP.HCM", phone: "(028) 3975 9696", position: [10.8047, 106.6269] }
  ]);

  useEffect(() => {
    const productFromState = location.state?.product;
    if (productFromState) {
      setProduct(productFromState);
      setMainImage(productFromState.image[0]);
      updateSizes(productFromState.category);
    } else {
      const fetchProductData = async () => {
        setLoading(true);
        try {
          if (products.length === 0) {
            const productsResponse = await fetch('http://localhost:3000/api/products');
            const productsData = await productsResponse.json();
            setProducts(productsData);
 
            const foundProduct = productsData.find(p => p.id.toString() === id || p.sku === id);
            if (foundProduct) {
              setProduct(foundProduct);
              setMainImage(foundProduct.image[0]);
              updateSizes(foundProduct.category);
            }
          } else {
            const foundProduct = products.find(p => p.id.toString() === id || p.sku === id);
            if (foundProduct) {
              setProduct(foundProduct);
              setMainImage(foundProduct.image[0]);
              updateSizes(foundProduct.category);
            }
          }
        } catch (error) {
          console.error('Error fetching product data:', error);
        } finally {
          setLoading(false);
        }
      };
      
      fetchProductData();
    }
  }, [id, location.state, products.length]);

  useEffect(() => {
    const fetchProducts = async () => {
      if (products.length === 0) {
        try {
          const response = await fetch('http://localhost:3000/api/products');
          const data = await response.json();
          setProducts(data);
        } catch (error) {
          console.error('Error fetching products:', error);
        }
      }
    };

    fetchProducts();
  }, [products.length]);
  
  
  useEffect(() => {
    const fetchReviews = async () => {
      if (product?.id) {
        try {
          const response = await fetch(`http://localhost:3000/api/reviews/product/${product.id}`);
          if (response.ok) {  
            const data = await response.json();
            setReviews(data);
          }
        } catch (error) {
          console.error('Error fetching reviews:', error);
        }
      }
    };

    fetchReviews();
  }, [product]);

  useEffect(() => {
    if (currentUser && location.state?.showReviewForm) {
      setShowReviewForm(true);
      navigate(location.pathname, { replace: true });
    }
  }, [currentUser, location.state]);

  const updateSizes = (category) => {
    if (category === 'Dây chuyền') {
      setSizes([22, 24, 26, 28]);
    } else if (category === 'nhẫn nam') {
      setSizes([14, 15, 16, 17, 18]);
    } else if (category === 'vòng') {
      setSizes([41, 42, 43]);
    } else {
      setSizes([12,13,14,15,16]);
    }
  };

  if (!product) {
    return (
        <Container className="mt-5">
          <p>Không tìm thấy thông tin sản phẩm.</p>
        </Container>
     
    );
  }

  const similarProducts = products.filter((p) => p.category === product.category && p.id !== product.id);

  const handleBuyNow = () => {
    if (!selectedSize) {
      setShowSizeModal(true);
      return;
    }
    addToCart(product, selectedSize);
    navigate('/cart');
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      setShowSizeModal(true);
      return;
    }
    addToCart(product, selectedSize);
  };

  const handleCallNow = () => {
    window.location.href = 'tel:0376581562';
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setSubmittingReview(true);
    
    try {
      const reviewData = {
        id: Date.now().toString(), // Generate a unique ID for the review
        productId: product.id,
        userId: currentUser._id,
        userName: currentUser.name || 'Người dùng',
        rating: newReview.rating,
        comment: newReview.comment,
        createdAt: new Date().toISOString()
      };
      
      const response = await fetch('http://localhost:3000/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reviewData),
      });
      
      if (response.ok) {
        const savedReview = await response.json();
        setReviews([...reviews, savedReview]);
        setNewReview({ rating: 5, comment: '' });
        setShowReviewForm(false);
      }
    } catch (error) {
      console.error('Error submitting review:', error);
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
  
      <Container className="mt-5">
        <Row>
          
          <Col md={6}>
          <Row>
            <Col md={3}>
            <div className="mt-3 d-flex flex-column align-items-center">
              {product.image.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`Thumbnail ${index}`}
                  className="img-thumbnail me-2"
                  style={{ width: '70px', height: '70px', cursor: 'pointer',marginTop: '8px' }}
                  onClick={() => setMainImage(img)}
                />
              ))}
            </div>
            </Col>
            <Col md={9}>
            <img
              src={mainImage}
              alt={product.name}
              className="w-100 rounded img-thumbnail"
              style={{ objectFit: 'cover' ,marginRight: '40px'}}
            />
            </Col>
          
            
          </Row>
            
            <div className="mt-3">
              <Tabs
                activeKey={activeTab}
                onSelect={(k) => setActiveTab(k)}
                id="product-detail-tabs"
                className="mb-3"
                fill
                variant="pills"
              >
                <Tab
                  eventKey="warranty"
                  title="Chính sách hậu mãi"
                  tabClassName="custom-tab"
                >
                  <div className="p-1">
                    <p className='mb-0'><b>Miễn phí bảo hành 6 tháng</b></p>
                    <ul>
                      <li>Bảo hành 6 tháng lỗi kỹ thuật, nước xi.</li>
                      <li>Miễn phí siêu âm và đánh bóng bằng máy chuyên dụng trọn đời.</li>
                      <li>Đối với sản phẩm bị oxy hóa, xuống màu, sẽ được siêu âm làm sạch bằng máy chuyên dụng (siêu âm, không xi) miễn phí trọn đời tại cửa hàng.</li>
                      <li>Miễn phí đánh bóng, siêu âm trọn đời.</li>
                      <li>Đối với nhẫn cưới được làm mới, đánh bóng, xi miễn phí trọn đời.</li>
                      <li>Miễn phí thay đá ECZ, CZ và đá tổng hợp.</li>
                      <li>Miễn phí thay đá tổng hợp, ECZ và CZ trong suốt thời gian bảo hành.</li>
                    </ul>

                    <p className='mb-0'><b>Không áp dụng bảo hành cho các trường hợp sau:</b></p>
                    <ul>
                      <li>Dây chuyền, lắc chế tác bị đứt gãy.</li>
                      <li>Sản phẩm bị lỗi do tác động bên ngoài, do quá trình sử dụng hoặc sử dụng không đúng cách dẫn đến sản phẩm bị biến dạng hoặc hư hỏng.</li>
                      <li>Không bảo hành kiềng, vòng, nữ trang 22K, 24K, dây chuyền, dây cổ chế tác, lắc chế tác bị đứt, gãy và sản phẩm bị lỗi do tác động bên ngoài.</li>
                      <li>Khách hàng cung cấp thông tin truy lục hóa đơn không chính xác.</li>
                    </ul>

                    <p className='mb-0'><b>Lưu ý về chính sách bảo hành:</b></p>
                    <ul>
                      <li>PNJ bảo hành các sản phẩm thuộc hệ thống cửa hàng kênh lẻ và online của PNJ.</li>
                      <li>Chế độ bảo hành sản phẩm có thể thay đổi theo chính sách của PNJ đối với các dòng hàng và chương trình khuyến mãi vào từng thời điểm.</li>
                    </ul>
                  </div>
                </Tab>

                <Tab
                  eventKey="description"
                  title="Mô tả sản phẩm"
                  tabClassName="custom-tab"
                >
                  <div className="p-1 mo_Ta">
                  <p className='backGround_MoTa'>Trọng lượng tham khảo: {product.details.weight} phân</p>
                    <p>Loại đá chính: {product.details.mainStoneType}</p>
                    <p className='backGround_MoTa'>Kích thước đá chính (tham khảo): {product.details.mainStoneSize}</p>
                    <p>Loại đá phụ: {product.details.subStonType} </p>
                    <p className='backGround_MoTa'>Số viên đá chính: {product.details.mainStonCount}</p>
                  <p >Giới tính: {product.details.gender}</p>
                    <p className='backGround_MoTa'>Số viên đá phụ: {product.details.subStonCount}</p>
                    <p>Thương hiệu: {product.details.brand}</p>
                    <p>Dù ở lứa tuổi nào, theo phong cách cổ điển hay hiện đại thì sắc màu của những viên đá ECZ màu trắng vẫn luôn biết chiều lòng các tín đồ thời trang. Mô phỏng nét kiêu sa của nàng, chiếc nhẫn vàng mới của PNJ trong BST Audax Rosa nhẹ nhàng kết đính những viên đá trắng tròn trịa trên chất vàng 14K, mang đến sản phẩm đầy tinh tế, tôn lên nhan sắc của phái đẹp.</p>
                    <p>Có thể nói, sản phẩm này như lời ví von xinh đẹp mà PNJ gửi tặng đến các giai nhân. Vì nàng luôn biết cách rực rỡ theo sắc màu riêng, như cầu vồng tản ánh sắc không bao giờ trùng lắp.</p>
                  </div>
                </Tab>

                <Tab
                  eventKey="faq"
                  title="Câu hỏi thường gặp"
                  tabClassName="custom-tab"
                >
                  <div className="p-1">
                  <Accordion className='custom-accordion'>
                    <Accordion.Item eventKey="0">
                      <Accordion.Header>Mua Online có ưu đãi gì đặc biệt cho tôi?</Accordion.Header>
                      <Accordion.Body>
                        PNJ mang đến nhiều trải nghiệm mua sắm hiện đại khi mua Online:
                        <ul>
                          <li>Ưu đãi độc quyền Online với hình thức thanh toán đa dạng.</li>
                          <li>Đặt giữ hàng Online, nhận tại cửa hàng.</li>
                          <li>Miễn phí giao hàng từ 1-7 ngày trên toàn quốc và giao hàng trong 3 giờ tại một số khu vực trung tâm với các sản phẩm có gắn nhãn.</li>
                          <li>Trả góp 0% lãi suất với đơn hàng từ 3 triệu.</li>
                          <li>Làm sạch trang sức trọn đời, khắc tên miễn phí theo yêu cầu (tùy kết cấu sản phẩm).</li>
                        </ul>
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>

                  <Accordion className='custom-accordion' >
                    <Accordion.Item eventKey="0">
                      <Accordion.Header className='accordion-header'>PNJ có thu mua lại trang sức không?</Accordion.Header>
                      <Accordion.Body>
                          <p>Shop có dịch vụ thu đổi trang sức PNJ tại hệ thống cửa hàng trên toàn quốc. Quý khách hàng có thể đến trực tiếp cửa hàng gần nhất để được tư vấn và định giá sản phẩm.</p>
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>

                  <Accordion className='custom-accordion'>
                    <Accordion.Item eventKey="0">
                      <Accordion.Header className='accordion-header'>Nếu đặt mua Online mà sản phẩm không đeo vừa thì có được đổi không?</Accordion.Header>
                      <Accordion.Body >
                          <p className='custom-paragraph'>PNJ có chính sách thu đổi trang sức vàng trong vòng 48 giờ, đổi ni/ size trang sức bạc trong vòng 72 giờ. Quý khách sẽ được áp dụng đổi trên hệ thống PNJ toàn quốc.</p>
                          <p className='custom-paragraph'>• Sản phẩm đeo lâu có xỉn màu không, bảo hành như thế nào?</p>
                          <p className='custom-paragraph'>Do tính chất hóa học, sản phẩm có khả năng oxy hóa, xuống màu. PNJ có chính sách bảo hành miễn phí về lỗi kỹ thuật, nước xi:</p>
                          <p className='custom-paragraph'>- Trang sức vàng: 6 tháng.</p>
                          <p className='custom-paragraph'>- Trang sức bạc: 3 tháng.</p>
                          <p className='custom-paragraph'>Ngoài ra, PNJ cũng cung cấp dịch vụ siêu âm làm sạch bằng máy chuyên dụng (siêu âm, không xi) miễn phí trọn đời tại hệ thống cửa hàng.</p>
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>


                  <Accordion className='custom-accordion'>
                    <Accordion.Item eventKey="0">
                      <Accordion.Header className='accordion-header'>Sản phẩm đeo lâu có xỉn màu không, bảo hành như thế nào?</Accordion.Header>
                      <Accordion.Body>
                          <p className='custom-paragraph'>Do tính chất hóa học, sản phẩm có khả năng oxy hóa, xuống màu. PNJ có chính sách bảo hành miễn phí về lỗi kỹ thuật, nước xi:</p>
                          <p className='custom-paragraph'>- Trang sức vàng: 6 tháng.</p>
                          <p className='custom-paragraph'>- Trang sức bạc: 3 tháng.</p>
                          <p className='custom-paragraph'> Ngoài ra, PNJ cũng cung cấp dịch vụ siêu âm làm sạch bằng máy chuyên dụng (siêu âm, không xi) miễn phí trọn đời tại hệ thống cửa hàng.</p>
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>


                  <Accordion className='custom-accordion'>
                    <Accordion.Item eventKey="0">
                      <Accordion.Header className='accordion-header'>Tôi muốn xem trực tiếp, cửa hàng nào còn hàng?</Accordion.Header>
                      <Accordion.Body>
                          <p className='custom-paragraph'>Với hệ thống cửa hàng trải rộng khắp toàn quốc, quý khách vui lòng liên hệ Hotline 1800 5454 57 (08:00-21:00, miễn phí cuộc gọi) để kiểm tra cửa hàng còn hàng và tư vấn chương trình khuyến mãi Online trước khi đến cửa hàng.</p>
                      </Accordion.Body>
                    </Accordion.Item>
                  </Accordion>
                  </div>
                </Tab>
              </Tabs>
            </div>
          </Col>
          <Col md={6}>
            <h3 className='mauXanh'>{product.name}</h3>
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="text-muted">Mã : GCXMXMW000524</span>
              <div>
                <AiFillStar style={{ color: 'gold', fontSize: '20px' }} /> 
                <AiFillStar style={{ color: 'gold', fontSize: '20px' }} /> 
                <AiFillStar style={{ color: 'gold', fontSize: '20px' }} /> 
                <AiFillStar style={{ color: 'gold', fontSize: '20px' }} /> 
                <AiFillStar style={{ color: 'gold', fontSize: '20px' }} /> 
              </div>
            </div>
            <div className='d-flex justify-content-between'>
              <p style={{ fontSize: '20px', color: '#3674B5' }} className='no-margin-bottom text-danger'>
                Giá: {product.price.toLocaleString()} VNĐ
              </p>
              <p className='no-margin-bottom'>Chỉ cần trả 1.011.000 ₫/tháng <i className="bi bi-info-circle" style={{ color: 'blue', marginLeft: 5 }}></i></p>
            </div>
            <div>
              <i className="text-muted">(Giá sản phẩm thay đổi tùy trọng lượng vàng và đá)</i>
            </div>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <div className="d-flex align-items-center">
                <AiFillStar style={{ color: 'gold', fontSize: '20px' }} />
                <span className="ms-1">{reviews.length} đánh giá</span>
              </div>
              <Button 
                variant="link" 
                className="p-0 text-decoration-none" 
                onClick={() => setActiveTab('reviews')}
              >
                Xem tất cả đánh giá
              </Button>
            </div>
            <div className='d-flex justify-content-between'>
              <span>Chọn kích cỡ</span>
              <i><u>Cách đo size nhẫn</u></i>
            </div>
            <div>
              <p className='mauXanh'>Vui lòng chọn size *</p>
              <div className="d-flex gap-2 flex-wrap">
                {sizes.map((size) => (
                  <div
                    key={size}
                    className={`size-box ${selectedSize === size ? 'selected' : ''}`}
                    onClick={() => setSelectedSize(size)}
                    style={{
                      width: '50px',
                      height: '50px',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      backgroundColor: selectedSize === size ? '#3674B5' : 'white',
                      color: selectedSize === size ? 'white' : 'black',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {size}
                  </div>
                ))}
              </div>
              
            </div>
            <div className='mt-3 border border-secondary rounded-3 shadow-lg'>
              <p className='backGround_MoTa'>Ưu đãi:</p>
              <div className='ps-2 pb-2' style={{ marginTop: -5 }}>
                <i className="bi bi-check-circle-fill text-primary me-1"></i>
                <span>Ưu đãi thêm lên đến 1.5tr khi thanh toán bằng thẻ TECHCOMBANK</span>
                <br />
                <span><i className="bi bi-check-circle-fill text-primary me-1"></i>Ưu đãi thêm 200K cho hóa đơn từ 2.5triệu bằng thẻ tín dụng Muadee by HDBank </span>
              </div>
            </div>
            <div className='d-flex justify-content-between backGround_MoTa-sevies mt-2'>
              <div>
                <img className='img-sevies' src="/img/shipping-icon.svg" alt="" />
                <b className='mauXanh ms-1'>MIỄN PHÍ giao trong 3 giờ</b>
              </div>
              <div>
                <img className='img-sevies' src="/img/shopping 247-icon.svg" alt="" />
                <b className='mauXanh ms-1'>Phục vụ 24/7</b>
              </div>
              <div>
                <img className='img-sevies' src="/img/thudoi-icon.svg" alt="" />
                <b className='mauXanh ms-1'>Thu đổi 48h</b>
              </div>
            </div>
            <Button 
              variant="danger" 
              className="mt-3 w-100" 
              style={{ lineHeight: '1.2' }}
              onClick={handleBuyNow}
            >
              <b>Mua ngay</b>
              <br />
              <span style={{ fontSize: 13 }}>(Giao hàng miễn phí tại nhà hoặc nhận tại cửa hàng)</span>
            </Button>
            <div className='d-flex justify-content-between'>
              <Button 
                variant="primary" 
                className="btn-add"
                onClick={handleAddToCart}
              >
                <b>Thêm vào giỏ hàng</b>
              </Button>
              <Button 
                className="btn-add"
                onClick={handleCallNow}
              >
                <b>Gọi ngay (miễn phí)</b>
              </Button>
            </div>

            <div className="p-3 mt-5">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <div>
                        <h5 className="mb-0 fw-bold">Đánh giá & Bình luận</h5>
                        <div className="d-flex align-items-center mt-1">
                          <div className="d-flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <AiFillStar 
                                key={star}
                                style={{ color: 'gold', fontSize: '16px', marginRight: '2px' }} 
                              />
                            ))}
                          </div>
                          <span className="ms-2 text-muted">({reviews.length} đánh giá)</span>
                        </div>
                      </div>
                      <Button 
                        variant="primary" 
                        className="review-button"
                        onClick={() => {
                          if (currentUser) {
                            setShowReviewForm(!showReviewForm);
                          } else {
                            setShowLoginPrompt(true);
                          }
                        }}
                      >
                        <i className="bi bi-pencil-fill me-2"></i>
                        {showReviewForm ? 'Hủy đánh giá' : 'Viết đánh giá'}
                      </Button>
                    </div>
                    
                    {/* Rating statistics */}
                    {reviews.length > 0 && (
                      <div className="rating-stats mb-4 p-3 border rounded bg-light">
                        <h6 className="mb-3">Phân phối đánh giá</h6>
                        <div className="d-flex align-items-center mb-2">
                          <div className="rating-label me-2">5 sao</div>
                          <div className="progress flex-grow-1" style={{ height: '12px' }}>
                            <div 
                              className="progress-bar bg-success" 
                              role="progressbar"
                              style={{ 
                                width: `${(reviews.filter(r => r.rating === 5).length / reviews.length) * 100}%`,
                              }}
                            />
                          </div>
                          <div className="ms-2 rating-count">
                            {reviews.filter(r => r.rating === 5).length}
                          </div>
                        </div>
                        <div className="d-flex align-items-center mb-2">
                          <div className="rating-label me-2">4 sao</div>
                          <div className="progress flex-grow-1" style={{ height: '12px' }}>
                            <div 
                              className="progress-bar bg-success" 
                              role="progressbar"
                              style={{ 
                                width: `${(reviews.filter(r => r.rating === 4).length / reviews.length) * 100}%`,
                              }}
                            />
                          </div>
                          <div className="ms-2 rating-count">
                            {reviews.filter(r => r.rating === 4).length}
                          </div>
                        </div>
                        <div className="d-flex align-items-center mb-2">
                          <div className="rating-label me-2">3 sao</div>
                          <div className="progress flex-grow-1" style={{ height: '12px' }}>
                            <div 
                              className="progress-bar bg-info" 
                              role="progressbar"
                              style={{ 
                                width: `${(reviews.filter(r => r.rating === 3).length / reviews.length) * 100}%`,
                              }}
                            />
                          </div>
                          <div className="ms-2 rating-count">
                            {reviews.filter(r => r.rating === 3).length}
                          </div>
                        </div>
                        <div className="d-flex align-items-center mb-2">
                          <div className="rating-label me-2">2 sao</div>
                          <div className="progress flex-grow-1" style={{ height: '12px' }}>
                            <div 
                              className="progress-bar bg-warning" 
                              role="progressbar"
                              style={{ 
                                width: `${(reviews.filter(r => r.rating === 2).length / reviews.length) * 100}%`,
                              }}
                            />
                          </div>
                          <div className="ms-2 rating-count">
                            {reviews.filter(r => r.rating === 2).length}
                          </div>
                        </div>
                        <div className="d-flex align-items-center">
                          <div className="rating-label me-2">1 sao</div>
                          <div className="progress flex-grow-1" style={{ height: '12px' }}>
                            <div 
                              className="progress-bar bg-danger" 
                              role="progressbar"
                              style={{ 
                                width: `${(reviews.filter(r => r.rating === 1).length / reviews.length) * 100}%`,
                              }}
                            />
                          </div>
                          <div className="ms-2 rating-count">
                            {reviews.filter(r => r.rating === 1).length}
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {showLoginPrompt && !currentUser && (
                      <Alert variant="info" className="mb-4 shadow-sm border-0">
                        <Alert.Heading className="fs-5">
                          <i className="bi bi-info-circle-fill me-2"></i>
                          Bạn cần đăng nhập để viết đánh giá
                        </Alert.Heading>
                        <p>Chia sẻ ý kiến của bạn về sản phẩm này để giúp những khách hàng khác đưa ra quyết định tốt hơn.</p>
                        <div className="d-flex">
                          <Button variant="primary" onClick={() => navigate('/login', { state: { from: location.pathname, showReviewForm: true } })} className="me-2">
                            <i className="bi bi-box-arrow-in-right me-1"></i> Đăng nhập
                          </Button>
                          <Button variant="outline-secondary" onClick={() => setShowLoginPrompt(false)}>
                            Để sau
                          </Button>
                        </div>
                      </Alert>
                    )}
                    
                    {showReviewForm && currentUser && (
                      <Card className="mb-4 shadow-sm review-form-card border-0">
                        <Card.Body className="p-4">
                          <h6 className="mb-3 fw-bold">Đánh giá của bạn</h6>
                          <Form onSubmit={handleReviewSubmit}>
                            <Form.Group className="mb-4">
                              <Form.Label className="fw-medium">Xếp hạng sản phẩm này</Form.Label>
                              <div className="rating-stars">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <div 
                                    key={star} 
                                    onClick={() => setNewReview({...newReview, rating: star})}
                                    className="rating-star-container"
                                  >
                                    <AiFillStar 
                                      style={{ 
                                        color: star <= newReview.rating ? 'gold' : '#e0e0e0', 
                                        fontSize: '32px',
                                        cursor: 'pointer',
                                        margin: '0 5px',
                                        transition: 'all 0.2s ease'
                                      }} 
                                    />
                                  </div>
                                ))}
                              </div>
                              <small className="text-muted d-block mt-1">
                                Chọn số sao mà bạn đánh giá cho sản phẩm này
                              </small>
                            </Form.Group>
                            <Form.Group className="mb-3">
                              <Form.Label className="fw-medium">Chi tiết đánh giá</Form.Label>
                              <Form.Control 
                                as="textarea" 
                                rows={4} 
                                placeholder="Chia sẻ trải nghiệm của bạn về sản phẩm này..." 
                                value={newReview.comment}
                                onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                                required
                                className="review-textarea"
                              />
                            </Form.Group>
                            <div className="d-flex justify-content-end">
                              <Button 
                                variant="outline-secondary" 
                                className="me-2"
                                onClick={() => setShowReviewForm(false)}
                              >
                                Hủy
                              </Button>
                              <Button 
                                variant="primary" 
                                type="submit"
                                disabled={submittingReview}
                              >
                                {submittingReview ? (
                                  <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    Đang gửi...
                                  </>
                                ) : (
                                  <>Gửi đánh giá</>
                                )}
                              </Button>
                            </div>
                          </Form>
                        </Card.Body>
                      </Card>
                    )}
                    
                    {reviews.length > 0 ? (
                      <div>
                        <h6 className="mb-3 review-section-title">Tất cả đánh giá ({reviews.length})</h6>
                        {reviews.map((review) => (
                          <Card key={review.id} className="mb-3 shadow-sm review-card border-0">
                            <Card.Body className="p-4">
                              <div className="d-flex justify-content-between">
                                <div className="d-flex">
                                  <div className="review-avatar me-3">
                                    <div className="avatar-circle">
                                      {review.userName ? review.userName.charAt(0).toUpperCase() : 'U'}
                                    </div>
                                  </div>
                                  <div>
                                    <p className="mb-0 fw-bold">{review.userName || 'Người dùng'}</p>
                                    <div className="d-flex align-items-center">
                                      <div className="rating-display">
                                        {[...Array(5)].map((_, i) => (
                                          <AiFillStar 
                                            key={i}
                                            style={{ 
                                              color: i < review.rating ? 'gold' : '#e0e0e0',
                                              fontSize: '14px',
                                              marginRight: '2px'
                                            }} 
                                          />
                                        ))}
                                      </div>
                                      <small className="text-muted ms-2">
                                        {new Date(review.createdAt).toLocaleDateString('vi-VN', {
                                          year: 'numeric',
                                          month: 'long',
                                          day: 'numeric'
                                        })}
                                      </small>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="review-content mt-3">
                                <p className="mb-0">{review.comment}</p>
                              </div>
                            </Card.Body>
                          </Card>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-5 empty-reviews">
                        <div className="empty-review-icon mb-3">
                          <i className="bi bi-chat-square-text" style={{ fontSize: '48px', color: '#ccc' }}></i>
                        </div>
                        <h5 className="text-muted mb-3">Chưa có đánh giá nào cho sản phẩm này</h5>
                        <p className="text-muted mb-4">Hãy là người đầu tiên chia sẻ trải nghiệm về sản phẩm này</p>
                        {!showReviewForm && !showLoginPrompt && (
                          <Button 
                            variant="primary" 
                            onClick={() => {
                              if (currentUser) {
                                setShowReviewForm(true);
                              } else {
                                navigate('/login', { state: { from: location.pathname, showReviewForm: true } });
                              }
                            }}
                          >
                            <i className="bi bi-pencil-fill me-2"></i>
                            Viết đánh giá đầu tiên
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
          </Col>
        </Row>
        <Row>
          <Col md={12}>
          <div className="store-map" style={{ height: "500px", width: "100%" }}>
                    <MapContainer 
                      center={[10.7783, 106.7017]} 
                      zoom={13} 
                      style={{ height: "100%", width: "100%", borderRadius: "8px" }}
                    >
                      <TileLayer
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      />
                      
                      {storeLocations.map(store => (
                        <Marker key={store.id} position={store.position}>
                          <Popup>
                            <div>
                              <h6>{store.name}</h6>
                              <p className="mb-1">{store.address}</p>
                              <p className="mb-0">{store.phone}</p>
                            </div>
                          </Popup>
                        </Marker>
                      ))}
                    </MapContainer>
                  </div>
          </Col>
        </Row>
        <Row>
          <Col md={12}>
            <h2>Sản phẩm tương tự</h2>
            <ProductCarousel products={similarProducts} />
          </Col>
        </Row>

        <Modal show={showSizeModal} onHide={() => setShowSizeModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Vui lòng chọn size</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>Bạn cần chọn size trước khi thêm sản phẩm vào giỏ hàng hoặc mua ngay.</p>
            <div className="d-flex gap-2 flex-wrap">
              {sizes.map((size) => (
                <div
                  key={size}
                  className={`size-box ${selectedSize === size ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedSize(size);
                    setShowSizeModal(false);
                  }}
                  style={{
                    width: '50px',
                    height: '50px',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    backgroundColor: selectedSize === size ? '#3674B5' : 'white',
                    color: selectedSize === size ? 'white' : 'black',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {size}
                </div>
              ))}
            </div>
          </Modal.Body>
        </Modal>
      </Container>
    
  );
};

export default ProductDetail;