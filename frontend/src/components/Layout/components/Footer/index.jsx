import { Container, Row, Col } from 'react-bootstrap';
import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerTop}>
        <Container fluid>
          <Row className="py-4">
            
            
            {/* Chính sách bảo hành */}
            <Col lg={4} md={6} sm={6} className="mb-4">
              <div className={styles.footerWrapInfo}>
                <h5 className={styles.footerTitle}>Thông tin chính sách</h5>
                <div className={styles.footerListInfo}>
                  <ul className={styles.footerListItems}>
                    <li className={styles.footerItem}>
                      <i className="fa-solid fa-angle-right"></i>
                      <a href="#" className={styles.footerItemLink}>
                        Chính sách bảo hành
                      </a>
                    </li>
                    <li className={styles.footerItem}>
                      <i className="fa-solid fa-angle-right"></i>
                      <a href="#" className={styles.footerItemLink}>
                        Chính sách bán hàng
                      </a>
                    </li>
                    <li className={styles.footerItem}>
                      <i className="fa-solid fa-angle-right"></i>
                      <a href="#" className={styles.footerItemLink}>
                        Chính sách bảo mật
                      </a>
                    </li>
                    <li className={styles.footerItem}>
                      <i className="fa-solid fa-angle-right"></i>
                      <a href="#" className={styles.footerItemLink}>
                        Chính sách giao hàng
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </Col>

            {/* Tổng đài */}
            <Col lg={4} md={6} sm={6} className="mb-4">
              <div className={styles.footerWrapInfo}>
                <h5 className={styles.footerTitle}>Tổng đài hỗ trợ</h5>
                <div className={styles.footerListInfo}>
                  <ul className={styles.footerListItems}>
                    <li className={styles.footerItem}>
                      <i className="fa-solid fa-phone"></i>
                      <span>Gọi mua hàng: </span>
                      <a href="tel:0376581562" className={styles.footerItemLink}>
                        0376581562
                      </a>
                    </li>
                    <li className={styles.footerItem}>
                      <i className="fa-solid fa-headset"></i>
                      <span>CSKH: </span>
                      <a href="tel:0376581562" className={styles.footerItemLink}>
                        0376581562
                      </a>
                    </li>
                    <li className={styles.footerItem}>
                      <i className="fa-solid fa-envelope"></i>
                      <span>Email: </span>
                      <a href="mailto:vodangkhoa270904@gmail.com" className={styles.footerItemLink}>
                        vodangkhoa270904@gmail.com
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </Col>

            {/* Thông tin & Đăng ký nhận tin */}
            <Col lg={4} md={6} sm={6} className="mb-4">
              <div className={styles.footerWrapInfo}>
                <h5 className={styles.footerTitle}>Đăng ký nhận tin</h5>
                <p className={styles.newsletterText}>Đăng ký để nhận thông tin về sản phẩm mới và khuyến mãi đặc biệt</p>
                
                <form className={styles.subscribeForm}>
                  <input type="email" placeholder="Email của bạn" className={styles.subscribeInput} />
                  <button type="submit" className={styles.subscribeButton}>
                    <i className="fa-solid fa-paper-plane"></i>
                  </button>
                </form>
                
                <div className={styles.footerPayments}>
                  <h6 className={styles.footerSubtitle}>Thanh toán</h6>
                  <div className={styles.paymentIcons}>
                    <img src="/img/pay_1.webp" alt="VISA" />
                    <img src="/img/pay_2.webp" alt="MasterCard" />
                    <img src="/img/pay_3.webp" alt="JCB" />
                    <img src="/img/pay_4.webp" alt="American Express" />
                    <img src="/img/pay_5.webp" alt="Momo" />
                    <img src="/img/pay_6.webp" alt="ZaloPay" />
                    <img src="/img/pay_7.webp" alt="COD" />
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Phần mạng xã hội và thông tin bản quyền */}
      <div className={styles.footerBottom}>
        <Container fluid>
          <Row>
            <Col lg={6} md={6} className={styles.footerCompanyInfo}>
              <p>Chịu Trách Nhiệm Quản Lý Nội Dung: Võ Đăng Khoa - Điện thoại liên hệ: 0376581562</p>
              <p>Địa chỉ: 320 Nguyễn Đình Chiểu, Thị Trấn Thanh Bình, Huyện Bù Đốp, Tỉnh Bình Phước</p>
            </Col>
            
            <Col lg={6} md={6} className={styles.footerSocial}>
              <div className={styles.socialLinks}>
                <a href="https://www.facebook.com/dgkhoa279" aria-label="Facebook">
                  <i className="fa-brands fa-facebook-f"></i>
                </a>
                <a href="#" aria-label="Instagram">
                  <i className="fa-brands fa-instagram"></i>
                </a>
                <a href="#" aria-label="Telegram">
                  <i className="fa-brands fa-telegram"></i>
                </a>
                <a href="#" aria-label="Twitter">
                  <i className="fa-brands fa-twitter"></i>
                </a>
                <a href="#" aria-label="Youtube">
                  <i className="fa-brands fa-youtube"></i>
                </a>
              </div>
            </Col>
          </Row>
          
          <div className={styles.copyright}>
            <p>© 2024 - Bản quyền thuộc về Dgkhoa279</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}

export default Footer;