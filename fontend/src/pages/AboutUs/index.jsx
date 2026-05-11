import { Container, Row, Col, Card, ProgressBar } from "react-bootstrap";
import { FaGem, FaAward, FaUsers, FaHandshake, FaChartLine, FaStore } from "react-icons/fa";
import "./style.css";

function AboutUs() {
    // Dữ liệu thống kê
    const statistics = [
        { icon: <FaStore />, value: "350+", label: "Cửa hàng trên toàn quốc" },
        { icon: <FaUsers />, value: "5 triệu+", label: "Khách hàng thân thiết" },
        { icon: <FaGem />, value: "1000+", label: "Mẫu trang sức độc quyền" },
        { icon: <FaAward />, value: "25+", label: "Năm kinh nghiệm" }
    ];

    // Dữ liệu giá trị cốt lõi
    const coreValues = [
        { icon: <FaGem />, title: "Chất lượng", content: "Cam kết sử dụng nguyên liệu chất lượng cao và quy trình chế tác nghiêm ngặt." },
        { icon: <FaHandshake />, title: "Uy tín", content: "Xây dựng niềm tin với khách hàng qua các sản phẩm và dịch vụ trong suốt hơn 25 năm." },
        { icon: <FaUsers />, title: "Tận tâm", content: "Luôn đặt khách hàng làm trọng tâm, mang đến trải nghiệm mua sắm tốt nhất." },
        { icon: <FaChartLine />, title: "Sáng tạo", content: "Không ngừng đổi mới trong thiết kế và công nghệ sản xuất trang sức." }
    ];

    // Dữ liệu thành tích
    const achievements = [
        { year: "2023", title: "Top 50 thương hiệu giá trị nhất Việt Nam" },
        { year: "2021", title: "Thương hiệu quốc gia Việt Nam" },
        { year: "2019", title: "Doanh nghiệp phát triển bền vững ASEAN" },
        { year: "2017", title: "Thương hiệu mạnh Việt Nam" }
    ];

    return (
        <>
            <div className="about-banner">
                <div className="overLay"></div>
                <div className="banner-content">
                    <h1>Về Luxuria</h1>
                    <p>Hành trình tỏa sáng vẻ đẹp Việt Nam</p>
                </div>
            </div>

           
            <section className="about-intro py-5">
                <Container>
                    <Row className="align-items-center">
                        <Col lg={6} className="mb-4 mb-lg-0">
                            <div className="intro-image-container">
                                <img src="/img/about-us__store-pic.webp" alt="PNJ Store" className="intro-image main-image" />
                                <img src="/img/he-thong-cua-hang.webp" alt="PNJ Interior" className="intro-image secondary-image" />
                                <div className="experience-badge">
                                    <span className="years">25+</span>
                                    <span className="text">Năm kinh nghiệm</span>
                                </div>
                            </div>
                        </Col>
                        <Col lg={6}>
                            <div className="section-heading">
                                <span className="subtitle">Giới thiệu</span>
                                <h2 className="title">Hành trình tỏa sáng hơn 25 năm</h2>
                            </div>
                            <p className="about-text" style={{marginLeft: '15px'}}>
                            Luxuria là thương hiệu cho dòng sản phẩm trang sức cao cấp chuyên về nhẫn cưới. Xuất hiện trên thị trường từ năm 1996 với hơn 25 năm kinh nghiệm, chúng tôi đã không ngừng nỗ lực trong việc sáng tạo và hoàn thiện sản phẩm.
                            </p>
                            <p className="about-text" style={{marginLeft: '15px'}}>
                                Hiện nay, trong lĩnh vực trang sức đặc biệt là nhẫn cưới, Luxuria đã có thể tự hào là một trong những thương hiệu nổi tiếng nhất, uy tín nhất với rất nhiều tình cảm yêu mến của khách hàng.
                            </p>
                            <Row className="about-features mt-4">
                                <Col sm={6}>
                                    <div className="feature-item">
                                        <div className="feature-icon">
                                            <FaGem />
                                        </div>
                                        <h4>Chất lượng hàng đầu</h4>
                                    </div>
                                </Col>
                                <Col sm={6}>
                                    <div className="feature-item">
                                        <div className="feature-icon">
                                            <FaAward />
                                        </div>
                                        <h4>Thiết kế độc quyền</h4>
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Thống kê */}
            <section className="statistics-section">
                <Container>
                    <Row>
                        {statistics.map((stat, index) => (
                            <Col md={3} sm={6} key={index} className="stat-col">
                                <div className="stat-item">
                                    <div className="stat-icon">{stat.icon}</div>
                                    <div className="stat-value">{stat.value}</div>
                                    <div className="stat-label">{stat.label}</div>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>

            {/* Lịch sử hình thành */}
            <section className="history-section py-5">
                <Container>
                    <div className="section-heading text-center mb-5">
                        <span className="subtitle">Lịch sử</span>
                        <h2 className="title">Lịch sử hình thành và phát triển</h2>
                    </div>

                    <div className="timeline">
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-date">1996</div>
                            <div className="timeline-content">
                                <h3>Thành lập Luxuria</h3>  
                                <p>Luxuria được thành lập với mục tiêu mang đến những sản phẩm trang sức chất lượng cao cho người tiêu dùng Việt Nam.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-date">2005</div>
                            <div className="timeline-content-left">
                                <h3>Mở rộng thị trường</h3>
                                <p>Luxuria bắt đầu mở rộng hệ thống cửa hàng ra nhiều tỉnh thành trên cả nước, đưa thương hiệu đến gần hơn với người tiêu dùng.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-date">2012</div>
                            <div className="timeline-content">
                                <h3>Phát triển dòng sản phẩm cao cấp</h3>
                                <p>Luxuria ra mắt dòng sản phẩm cao cấp với các thiết kế độc quyền, nâng tầm giá trị thương hiệu.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-date">2020</div>
                            <div className="timeline-content-left">
                                <h3>Chuyển đổi số</h3>
                                <p>Luxuria đẩy mạnh chuyển đổi số, phát triển nền tảng thương mại điện tử và ứng dụng công nghệ trong quy trình sản xuất.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-dot"></div>
                            <div className="timeline-date">Hiện tại</div>
                            <div className="timeline-content">
                                <h3>Thương hiệu hàng đầu</h3>
                                <p>Luxuria trở thành thương hiệu trang sức hàng đầu Việt Nam với hơn 350 cửa hàng trên toàn quốc và tiếp tục mở rộng.</p>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Giá trị cốt lõi */}
            <section className="core-values-section py-5">
                <Container>
                    <div className="section-heading text-center mb-5">
                        <span className="subtitle">Giá trị cốt lõi</span>
                        <h2 className="title">Điều làm nên thương hiệu Luxuria</h2>
                    </div>
                    <Row>
                        {coreValues.map((value, index) => (
                            <Col md={3} sm={6} key={index} className="mb-4">
                                <Card className="value-card h-100">
                                    <Card.Body className="text-center">
                                        <div className="value-icon">{value.icon}</div>
                                        <Card.Title className="value-title">{value.title}</Card.Title>
                                        <Card.Text>{value.content}</Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>


            <section className="achievements-section py-5">
                <Container>
                    <Row className="align-items-center">
                        <Col lg={5} className="mb-4 mb-lg-0">
                            <div className="section-heading">
                                <span className="subtitle">Thành tựu</span>
                                <h2 className="title">Sự công nhận của khách hàng và xã hội</h2>
                            </div>
                            <p className="about-text mb-4">
                                Trong suốt hành trình phát triển, Luxuria đã đạt được nhiều thành tựu quan trọng, khẳng định vị thế thương hiệu trang sức hàng đầu Việt Nam.
                            </p>
                            <div className="achievements-list">
                                {achievements.map((achievement, index) => (
                                    <div key={index} className="achievement-item">
                                        <div className="achievement-year">{achievement.year}</div>
                                        <div className="achievement-content">{achievement.title}</div>
                                    </div>
                                ))}
                            </div>
                        </Col>
                        <Col lg={7}>
                            <div className="progress-wrapper">
                                <div className="skill-item mb-4">
                                    <div className="d-flex justify-content-between mb-2">
                                        <span className="skill-name">Độ hài lòng khách hàng</span>
                                        <span className="skill-percentage">96%</span>
                                    </div>
                                    <div className="custom-progress progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '96%' }} aria-valuenow="96" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </div>
                                <div className="skill-item mb-4">
                                    <div className="d-flex justify-content-between mb-2">
                                        <span className="skill-name">Độ nhận diện thương hiệu</span>
                                        <span className="skill-percentage">92%</span>
                                    </div>
                                    <div className="custom-progress progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '92%' }} aria-valuenow="92" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </div>
                                <div className="skill-item mb-4">
                                    <div className="d-flex justify-content-between mb-2">
                                        <span className="skill-name">Chất lượng sản phẩm</span>
                                        <span className="skill-percentage">98%</span>
                                    </div>
                                    <div className="custom-progress progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '98%' }} aria-valuenow="98" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </div>
                                <div className="skill-item">
                                    <div className="d-flex justify-content-between mb-2">
                                        <span className="skill-name">Dịch vụ khách hàng</span>
                                        <span className="skill-percentage">94%</span>
                                    </div>
                                    <div className="custom-progress progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '94%' }} aria-valuenow="94" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

         
        </>
    );
}

export default AboutUs;