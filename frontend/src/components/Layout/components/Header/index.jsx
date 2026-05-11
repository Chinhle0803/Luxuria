import styles from './Header.module.css';
import '../../../../styles/styles.css'
import { Link, useNavigate, useLocation } from 'react-router-dom';
import CustomDropdown from '../../../CustomDropDown/CustomDropDown';
import { Navbar, Nav, NavDropdown, Container, Form, FormControl, InputGroup, Badge } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import { useCart } from '../../../../contexts/CartContext';
import { useAuth } from '../../../../contexts/AuthContext';

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { cartCount } = useCart();
  const { currentUser, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const productColumns = [
    { title: 'Trang sức', items: [
      {name: 'Nhẫn', searchKey: 'Nhẫn'},
      {name: 'Bông tai', searchKey: 'Bông tai'},
      {name: 'Lắc tay', searchKey: 'Lắc tay'},
      {name: 'Dây chuyền', searchKey: 'Dây chuyền'}
    ]},
    { title: 'Trang sức cưới', items: [
      {name: 'Nhẫn cưới', searchKey: 'Nhẫn cưới'},
      {name: 'Nhẫn cầu hôn', searchKey: 'Nhẫn cầu hôn'},
      {name: 'Nhẫn kỷ niệm', searchKey: 'Nhẫn kỷ niệm'}
    ]},
    { title: 'Kim cương', items: [
      {name: 'Nhẫn kim cương', searchKey: 'Nhẫn kim cương'},
      {name: 'Lắc kim cương', searchKey: 'Lắc kim cương'}
    ]},
    { title: 'Trang sức trẻ em', items: [
      {name: 'Lắc', searchKey: 'Lắc'},
      {name: 'Nhẫn', searchKey: 'Nhẫn'},
      {name: 'Bông tai', searchKey: 'Bông tai'}
    ]},
  ];

  const giftColumns = [
    { title: 'Gợi ý quà tặng', items: [
      {name: 'Cho Nàng', searchKey: 'Trang sức nữ'},
      {name: 'Cho Chàng', searchKey: 'Trang sức nam'},
      {name: 'Cho Mẹ', searchKey: 'Trang sức'},
      {name: 'Cho Cha', searchKey: 'Trang sức nam'}
    ]},
    { title: 'Quà Tặng Đặc Biệt', items: [
      {name: 'Phiếu Quà Tặng', searchKey: 'Quà tặng'},
      {name: 'Quà Tặng Mỳ Nghệ', searchKey: 'Mỹ nghệ'},
      {name: 'Tranh Phong Thủy', searchKey: 'Phong thủy'}
    ]},
  ];

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Search input:', searchQuery.trim());
      const encodedQuery = encodeURIComponent(searchQuery.trim());
      console.log('Encoded query:', encodedQuery);
      navigate(`/products?search=${encodedQuery}`);
    }
  };

  const searchByKeyword = (keyword) => {
    const encodedKeyword = encodeURIComponent(keyword.trim());
    console.log('Original keyword:', keyword.trim());
    console.log('Encoded keyword:', encodedKeyword);
    navigate(`/products?search=${encodedKeyword}`);
  };

  return (
    <>
      <div style={{ height: scrolled ? '65px' : '80px' }}></div>
      
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <Navbar 
          className={`p-0 fixed-top ${scrolled ? styles.scrolled : ''}`}
          expand="lg"
          style={{ 
            backgroundColor: scrolled ? '#fff' : 'rgba  (255, 255, 255, 0.95)',
            boxShadow: scrolled ? '0 2px 10px rgba(0,0,0,0.1)' : 'none',
            transition: 'all 0.3s ease',
            height: scrolled ? '65px' : '80px'
          }}
        >
          <Container fluid className={styles.headerContainer}>
            <Navbar.Brand as={Link} to="/Home" className={styles.brandLogo}>
              <div className={styles.logoWrapper}>
                <h1 className={styles.logoText}>
                  <span className={styles.logoSymbol}>L</span>uxuria
                </h1>
                <span className={styles.logoTagline}>Fine Jewelry</span>
              </div>
            </Navbar.Brand>
            
            <Navbar.Toggle aria-controls="navbarNav" />
            <Navbar.Collapse id="navbarNav">
              <Nav className={`me-auto ${styles.mainNav}`}>
                <Nav.Link as={Link} to="/Home" className={styles.navLink}>Trang chủ</Nav.Link>
                <Nav.Link as={Link} to="/AboutUs" className={styles.navLink}>Giới thiệu</Nav.Link>
                <CustomDropdown 
                  title="Liên hệ" 
                  columns={[
                    { title: 'Kết nối với chúng tôi', items: [
                      {name: <><i className="fa-brands fa-facebook me-2" style={{ color: '#2977ff' }}></i>Facebook</>, searchKey: 'https://www.facebook.com/dgkhoa279'},
                      {name: <><i className="fa-brands fa-instagram me-2" style={{ color: '#E1306C' }}></i>Instagram</>, searchKey: 'https://www.instagram.com/dgkhoa279/'},
                      {name: <><i className="fa-brands fa-tiktok me-2" style={{ color: '#000000' }}></i>Tiktok</>, searchKey: '#'}
                    ]}
                  ]} 
                  className={styles.navDropdown}
                  onItemClick={(url) => window.open(url, '_blank')}
                />
                <CustomDropdown 
                  title="Sản phẩm" 
                  columns={productColumns} 
                  className={styles.navDropdown} 
                  onItemClick={searchByKeyword}
                />
                <CustomDropdown title="Quà tặng" columns={giftColumns} className={styles.navDropdown} />

                <Nav.Link as={Link} to="/Blog" className={styles.navLink}>Tin tức</Nav.Link>
              </Nav>
            </Navbar.Collapse>

            <div className={styles.headerActions}>
              <Form onSubmit={handleSearchSubmit} className={`me-3 ${styles.searchGroup}`}>
                <InputGroup>
                  <FormControl 
                    placeholder="Tìm kiếm..." 
                    className={styles.searchInput} 
                    value={searchQuery}
                    onChange={handleSearch}
                    aria-label="Search products"
                    
                  />
                  <InputGroup.Text 
                    className={styles.searchIcon} 
                    onClick={() => searchQuery.trim() && searchByKeyword(searchQuery)} 
                    style={{ cursor: 'pointer' }}
                  >
                    <i className="fa-solid fa-magnifying-glass"></i>
                  </InputGroup.Text>
                </InputGroup>
              </Form>

              <div className={styles.iconGroup}>
                <div className={`${styles.iconItem} me-3`}>
                  <CustomDropdown 
                    title={
                      <div className={styles.iconLink}>
                        <div className={styles.iconWrapper}>
                          <i className="fa-solid fa-phone"></i>
                        </div>
                        <span className={styles.iconText}>Hỗ trợ</span>
                      </div>
                    } 
                    columns={[
                      { title: 'Liên hệ hỗ trợ', items: [
                        {name: <><i className="fa-solid fa-phone me-2" style={{ color: '#28a745' }}></i>Gọi ngay: 0376581562</>, searchKey: 'tel:0376581562'},
                        {name: <><i className="fa-solid fa-envelope me-2" style={{ color: '#007bff' }}></i>Email hỗ trợ</>, searchKey: 'mailto:support@luxuria.com'},
                        {name: <><i className="fa-solid fa-comment me-2" style={{ color: '#fd7e14' }}></i>Chat trực tuyến</>, searchKey: '#chat'}
                      ]}
                    ]} 
                    className={styles.supportDropdown}
                    onItemClick={(action) => {
                      if (action.startsWith('tel:') || action.startsWith('mailto:')) {
                        window.location.href = action;
                      } else if (action === '#chat') {
                       
                        alert('Tính năng chat đang được phát triển');
                      }
                    }}
                  />
                </div>

                <div className={styles.iconItem}>
                  <Link to="/Cart" className={styles.iconLink}>
                    <div className={styles.iconWrapper}>
                      <i className="fa-solid fa-cart-shopping"></i>
                      <Badge pill bg="danger" className={styles.cartBadge}>{cartCount}</Badge>
                    </div>
                    <span className={styles.iconText}>Giỏ hàng</span>
                  </Link>
                </div>

                <div className={styles.iconItem}>
                  {currentUser ? (
                    <div className={styles.userDropdown}>
                      <Link to="/profile" className={styles.iconLink}>
                        <div className={styles.iconWrapper}>
                          <i className="fa-solid fa-user"></i>
                        </div>
                        <span className={styles.iconText}>{currentUser.name}</span>
                      </Link>
                      
                    </div>
                  ) : ( 
                    <Link 
                      to="/Login" 
                      state={{ from: location.pathname }}
                      className={styles.iconLink}
                    >
                      <div className={styles.iconWrapper}>
                        <i className="fa-solid fa-user"></i>
                      </div>
                      <span className={styles.iconText}>Đăng nhập</span>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </Container>
        </Navbar>
      </header>
    </>
  );
}

export default Header;