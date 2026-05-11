import DefaultLayout from "../../components/Layout/DefaultLayout";
import { Carousel, Container, Row, Col, Form, Badge } from 'react-bootstrap';
import { useState, useEffect } from "react";
import Button from "../../components/Button";
import { FaArrowRight, FaHeart, FaGem, FaStar, FaRegStar, FaSearch } from 'react-icons/fa';
import './Home.css';
import ProductCarousel from "../../components/Product/ProductCarousel";
import { useNavigate } from "react-router-dom";
import CustomButton from '../../components/CustomButton';
function Home() {
    const [animatedItems, setAnimatedItems] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    function normalizeString(str) {
      return str
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '');
    }
    const handleItemClick = (item, columnTitle) => {
      console.log('Clicked:', item, columnTitle);
      const normalizedColumnTitle = normalizeString(columnTitle);
      const normalizedItem = normalizeString(item);
      const path = `/product/${normalizedColumnTitle}/${normalizedItem}`;
      navigate(path, { state: { category: item } });
    };
    const dataHomeContent = [
      {
          id: 1,
          title: 'Kiệt tác vĩnh cửu',
          text: 'Khám phá những bí mật đằng sau quá trình tạo nên một kiệt tác trang sức cao cấp.',
          images: '../img/homeFt1.jpg',
      },
      {
          id: 2,
          title: 'Đặt lịch hẹn',
          text: 'Khám phá những tuyệt tác trang sức tinh xảo của chúng tôi tại cửa hàng Pnj gần nhất.',
          images: '../img/homeFt2.webp',
      },
      {
          id: 3,
          title: 'Những viên kim cương độc đáo',
          text: 'Hãy say đắm trước những kiệt tác trang sức cao cấp, mê hoặc mọi ánh nhìn với vẻ đẹp cuốn hút phi thường.',
          images: '../img/homeFt3.webp',
      },
  ]
    useEffect(() => {
        const handleScroll = () => {
            const elements = document.querySelectorAll('.animate-on-scroll:not(.animated)');
            elements.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top <= window.innerHeight * 0.85) {
                    el.classList.add('animated', 'fade-in');
                    setAnimatedItems(prev => [...prev, el]);
                }
            });
        };
        const dataHomeContent = [
          {
              id: 1,
              title: 'Kiệt tác vĩnh cửu',
              text: 'Khám phá những bí mật đằng sau quá trình tạo nên một kiệt tác trang sức cao cấp.',
              images: '../img/homeFt1.jpg',
          },
          {
              id: 2,
              title: 'Đặt lịch hẹn',
              text: 'Khám phá những tuyệt tác trang sức tinh xảo của chúng tôi tại cửa hàng Pnj gần nhất.',
              images: '../img/homeFt2.webp',
          },
          {
              id: 3,
              title: 'Những viên kim cương độc đáo',
              text: 'Hãy say đắm trước những kiệt tác trang sức cao cấp, mê hoặc mọi ánh nhìn với vẻ đẹp cuốn hút phi thường.',
              images: '../img/homeFt3.webp',
          },
      ]
        window.addEventListener('scroll', handleScroll);
        handleScroll();
        
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    useEffect(() => {
        const fetchProducts = async () => {
          try {
            const response = await fetch('http://localhost:3000/api/products');
            const data = await response.json();
            setProducts(data);
          } catch (error) {
            console.error('Error fetching products:', error);
          } finally {
            setLoading(false);
          }
        };
    
        fetchProducts();
      }, []);
    
    return (
      
            <div>
                <div className="container-fluid px-0">
                    <Carousel
                        style={{ maxHeight: '600px', overflow: 'hidden' }}
                        indicators={true}
                        className="carousel-fade hero-carousel"
                    >
                        <Carousel.Item>
                            <img
                                className="d-block w-100"
                                src="../img/egift-t3-25-1972x640CTA.jpg"
                               
                            />
                            
                        </Carousel.Item>
                        <Carousel.Item>
                            <img
                                className="d-block w-100"
                                src="../img/tabsale-t4-25-1972x640CTA.jpg"
                               
                            />
                            
                        </Carousel.Item>
                    </Carousel>
                </div>
                
                <Container className="mt-5">
              <div className="search-categories mb-4">
                <h3 className="text-center mb-4 category-title  ">Bạn đang tìm gì hôm nay?</h3>
                <Row className="justify-content-center">
                  <Col md={2} className="mb-3" onClick={() => handleItemClick('Nhẫn kim cương','Kim cương')}>
                    <div className="category-item" >
                      <img src="../img/kim_cuong.png" alt="Nhẫn kim cương" className="category-image" />
                      <p>Nhẫn kim cương</p>
                    </div>
                  </Col>
                  <Col md={2} className="mb-3" onClick={() => handleItemClick('Nhẫn cưới','Trang sức cưới')}>
                    <div className="category-item" >
                      <img src="../img/nhan_cuoi.png" alt="Nhẫn cưới" className="category-image" />
                      <p>Nhẫn cưới</p>
                    </div>
                  </Col>
                  <Col md={2} className="mb-3" onClick={() => handleItemClick('Nhẫn cầu hôn','Trang sức cưới')}>
                    <div className="category-item" >
                      <img src="../img/nhan_cau_hon.png" alt="Nhẫn cầu hôn" className="category-image" />
                      <p>Nhẫn cầu hôn</p>
                    </div>
                  </Col>
                  <Col md={2} className="mb-3" onClick={() => handleItemClick('Bông tai','Trang sức')}>
                    <div className="category-item" >
                      <img src="../img/bong_tai_ecz.png" alt="Bông tai ECZ" className="category-image" />
                      <p>Bông tai ECZ</p>
                    </div>
                  </Col>
                  <Col md={2} className="mb-3" onClick={() => handleItemClick('Dây chuyền vàng','Trang suc')}>
                    <div className="category-item" >
                      <img src="../img/day_chuyen_vang.png" alt="Dây chuyền vàng" className="category-image" />
                      <p>Dây chuyền vàng</p>
                    </div>
                  </Col>
                  <Col md={2} className="mb-3" onClick={() => handleItemClick('Đồng hồ kim cương','Kim cương')}>
                    <div className="category-item">
                      <img src="../img/dong_ho_kim_cuong.png" alt="Đồng hồ kim cương" className="category-image" />
                      <p>Đồng hồ kim cương</p>
                    </div>
                  </Col>
                  <Col md={2} className="mb-3" onClick={() => handleItemClick('Trang sức mới','Trang sức')}>
                    <div className="category-item" >
                      <img src="../img/trang_suc_moi.png" alt="Trang sức mới" className="category-image" />
                      <p>Trang sức mới</p>
                    </div>
                  </Col>
                  <Col md={2} className="mb-3" onClick={() => handleItemClick('Trang sức cưới','Trang sức')}>
                    <div className="category-item" >
                      <img src="../img/trang_suc_cuoi.jpg" alt="Trang sức cưới" className="category-image" />
                      <p>Trang sức cưới</p>
                    </div>
                  </Col>
                  <Col md={2} className="mb-3" onClick={() => handleItemClick('Trang sức nam','Trang sức')}>
                    <div className="category-item" >
                      <img src="../img/trang_suc_nam.jpg" alt="Trang sức nam" className="category-image" />
                      <p>Trang sức nam</p>
                    </div>
                  </Col>
                  <Col md={2} className="mb-3" onClick={() => handleItemClick('Trang sức may mắn','Trang sức')}>
                    <div className="category-item" >
                      <img src="../img/trang_suc_may_man.jpg" alt="Trang sức may mắn" className="category-image" />
                      <p>Trang sức may mắn</p>
                    </div>
                  </Col>
                  <Col md={2} className="mb-3" onClick={() => handleItemClick('Trang sưc vàng','Trang sức',)}>
                    <div className="category-item">
                      <img src="../img/trang_suc_vang.jpg" alt="Trang sức vàng" className="category-image" />
                      <p>Trang sức vàng</p>
                    </div>
                  </Col>
                  <Col md={2} className="mb-3" onClick={() => handleItemClick('Trang sức bạc','Trang sức')}>
                    <div className="category-item" >
                      <img src="../img/trang_suc_bac.jpg" alt="Trang sức bạc" className="category-image" />
                      <p>Trang sức bạc</p>
                    </div>
                  </Col>
                </Row>
              </div>
            </Container>
                <Container className="my-5" >
  <h3 className="text-center mb-4 fw-bold ">Thương hiệu nổi bật</h3>
  <div className="bg-light py-4 rounded shadow-sm px-4">
    <Carousel
      className="featured-brands-carousel"
      indicators={true}
      interval={3000}
      controls={true}
    >
      <Carousel.Item>
        <Row className="justify-content-center">
          <Col md={4} className="text-center">
            <div className="brand-feature-item">
              <img 
                src="../img/jc1.png" 
                alt="PNJ Hello Kitty Collection" 
                className="img-fluid rounded shadow-sm" 
                style={{ width: '100%', objectFit: 'cover' }}
              />
            </div>
          </Col>
          <Col md={4} className="text-center">
            <div className="brand-feature-item">
              <img 
                src="../img/jc2.png" 
                alt="PNJ Watch Collection" 
                className="img-fluid rounded shadow-sm" 
                style={{ width: '100%', objectFit: 'cover' }}
              />
            </div>
          </Col>
          <Col md={4} className="text-center">
            <div className="brand-feature-item">
              <img 
                src="../img/jc3.jpg" 
                alt="Style by PNJ Collection" 
                className="img-fluid rounded shadow-sm" 
                style={{ width: '100%', objectFit: 'cover' }}
              />
            </div>
          </Col>
        </Row>
      </Carousel.Item>
      <Carousel.Item>
        <Row className="justify-content-center">
          <Col md={4} className="text-center">
            <div className="brand-feature-item">
              <img 
                src="../img/jc4.jpg" 
                alt="Style by PNJ Collection" 
                className="img-fluid rounded shadow-sm" 
                style={{ width: '100%', objectFit: 'cover' }}
              />
            </div>
          </Col>
          <Col md={4} className="text-center">
            <div className="brand-feature-item">
              <img 
                src="../img/jc5.png" 
                alt="Style by PNJ Collection" 
                className="img-fluid rounded shadow-sm" 
                style={{ width: '100%', objectFit: 'cover' }}
              />
            </div>
          </Col>
         
          <Col md={4} className="text-center">
            <div className="brand-feature-item">
              <img 
                src="../img/jc1.png" 
                alt="PNJ Hello Kitty Collection" 
                className="img-fluid rounded shadow-sm" 
                style={{ width: '100%', objectFit: 'cover' }}
              />
            </div>
          </Col>
        </Row>
      </Carousel.Item>
    </Carousel>
  </div>
</Container>    

                <Container className="my-5 ">
                <h3 className="text-center mb-4 category-title">Sản phẩm bán chạy</h3>
                  <ProductCarousel products={products} />
                </Container>  

                <Row style={{ padding: '80px 50px' }}>
                    {dataHomeContent.map((item) => (
                        <Col lg={4} key={item.id}>
                            <div>
                                <img style={{ width: '100%' }} src={item.images} alt="" />
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <h5 style={{ marginTop: '14px' }}>{item.title}</h5>
                                <p style={{height:'50px'}}>{item.text}</p>
                                <div className="d-flex" style={{ justifyContent: 'center' }}>
                                    <CustomButton>Discover</CustomButton>
                                </div>

                            </div>
                        </Col>
                    ))}
                </Row>
            </div>
      
    );
}

export default Home;