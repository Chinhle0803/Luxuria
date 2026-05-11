import { useState, useEffect } from "react";
import "./Blog.css"; 
import { Container, Row, Col, Form, InputGroup, Card, Badge } from "react-bootstrap";
import ReactPaginate from "react-paginate";
import { FaSearch, FaClock, FaEye, FaHeart } from "react-icons/fa";

// Mở rộng dữ liệu mẫu có thêm trường category và readingTime
const articles = [
    {
        id: 1,
        title: "Chinh phục bạn gái với bộ trang sức bạc PNJ",
        date: "28/12/2024",
        description: "Với thiết kế độc đáo, ấn tượng, mỗi bộ trang sức bạc tại PNJ là kết quả từ sự tìm tòi, sáng tạo của đội ngũ thiết kế.",
        image: "/img/a-836.jpg",
        link: "#",
        category: "Tư vấn",
        readingTime: "5 phút",
        views: 1254,
        featured: true
    },
    {
        id: 2,
        title: "Dây chuyền nữ tính cho bạn gái",
        date: "28/12/2024",
        description: "PNJ luôn chú ý giới thiệu, cung cấp những thiết kế phù hợp với nữ giới. Trong đó, các mẫu dây chuyền nữ tính luôn được đánh giá cao và rất được yêu thích.",
        image: "/img/daychuyen.png",
        link: "#",
        category: "Xu hướng",
        readingTime: "4 phút",
        views: 987,
        featured: false
    },
    {
        id: 3,
        title: "Cơ hội mua sắm cưới lớn nhất đầu năm 2018",
        date: "28/12/2024",
        description: "Hàng ngàn ưu đãi trong 2 ngày 14-15/4 sẽ diễn ra tại LUXURY PALACE: bàn tiệc cưới, trang trí cưới, váy cưới, album cưới, nữ trang cưới...",
        image: "/img/co-hoi-mua-sam-4-hc.jpg",
        link: "#",
        category: "Khuyến mãi",
        readingTime: "3 phút",
        views: 2145,
        featured: true
    },
    {
        id: 4,
        title: "Trang sức bộ PNJ – Vẻ đẹp tinh tế và hoàn mỹ",
        date: "28/01/2025",
        description: "Hãy tìm đến PNJ để có thể sở hữu những trang sức bộ đẹp nhất. Vẻ đẹp tinh tế và hoàn mỹ chính là ưu điểm nổi bật của các trang sức theo bộ từ thương hiệu PNJ.",
        image: "/img/bo-trang-suc-3-hc.jpg",
        link: "#",
        category: "Sản phẩm mới",
        readingTime: "6 phút",
        views: 1632,
        featured: false
    },
    {
        id: 5,
        title: "Chọn trang sức phong thủy đón năm mới nhiều tài lộc",
        date: "28/02/2025",
        description: "Là công ty chuyên cung cấp trang sức cho người Việt, PNJ cũng hiểu rõ tầm quan trọng của trang sức phong thủy",
        image: "/img/trang-suc-phong-thuy-4-hc.jpg",
        link: "#",
        category: "Phong thủy",
        readingTime: "7 phút",
        views: 3450,
        featured: true
    },
    {
        id: 6,
        title: "5 bí quyết chọn trang sức cưới chuẩn không cần chỉnh cho cô dâu",
        date: "28/12/2024",
        description: "Bạn nên tham khảo 5 mẹo nhỏ dưới đây của PNJ nhé!",
        image: "/img/lua-chon-trang-suc-phu-hop-voi-vay-cuoi-1-hc.jpg",
        link: "#",
        category: "Tư vấn cưới",
        readingTime: "8 phút",
        views: 4521,
        featured: false
    },
];

const categories = [
    { id: 1, name: "Tất cả", count: articles.length },
    { id: 2, name: "Tư vấn", count: articles.filter(a => a.category === "Tư vấn").length },
    { id: 3, name: "Xu hướng", count: articles.filter(a => a.category === "Xu hướng").length },
    { id: 4, name: "Khuyến mãi", count: articles.filter(a => a.category === "Khuyến mãi").length },
    { id: 5, name: "Sản phẩm mới", count: articles.filter(a => a.category === "Sản phẩm mới").length },
    { id: 6, name: "Phong thủy", count: articles.filter(a => a.category === "Phong thủy").length },
    { id: 7, name: "Tư vấn cưới", count: articles.filter(a => a.category === "Tư vấn cưới").length },
];

const itemsPerPage = 6;

function Blog() {
    const [currentPage, setCurrentPage] = useState(0);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("Tất cả");
    const [filteredArticles, setFilteredArticles] = useState(articles);

    // Lọc bài viết dựa trên tìm kiếm và danh mục
    useEffect(() => {
        const results = articles.filter(article => {
            const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                article.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = selectedCategory === "Tất cả" || article.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
        
        setFilteredArticles(results);
        setCurrentPage(0); // Reset về trang đầu tiên khi lọc
    }, [searchTerm, selectedCategory]);

    const offset = currentPage * itemsPerPage;
    const currentItems = filteredArticles.slice(offset, offset + itemsPerPage);
    const pageCount = Math.ceil(filteredArticles.length / itemsPerPage);

    const handlePageClick = ({ selected }) => {
        setCurrentPage(selected);
        window.scrollTo(0, 0);
    };

    const featuredArticles = articles.filter(article => article.featured).slice(0, 3);

    return (
        <>
            {/* Banner */}
            <div className="blog-banner">
                <div className="overlay"></div>
                <div className="banner-content">
                    <h1 className="blog-title">Tin tức & Xu hướng</h1>
                    <p className="banner-subtitle">Khám phá thế giới trang sức cùng PNJ</p>
                </div>
            </div>

            <Container className="py-5">
                {/* Search and Filters */}
                <Row className="mb-5">
                    <Col lg={8}>
                        <InputGroup className="mb-3 search-box">
                            <Form.Control
                                placeholder="Tìm kiếm bài viết..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <InputGroup.Text>
                                <FaSearch />
                            </InputGroup.Text>
                        </InputGroup>
                    </Col>
                    <Col lg={4}>
                        <Form.Select 
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="category-select"
                        >
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.name}>
                                    {cat.name} ({cat.count})
                                </option>
                            ))}
                        </Form.Select>
                    </Col>
                </Row>

                {/* Featured Articles */}
                {selectedCategory === "Tất cả" && searchTerm === "" && (
                    <>
                        <h2 className="section-title mb-4">Bài viết nổi bật</h2>
                        <Row className="mb-5">
                            {featuredArticles.map((article) => (
                                <Col md={4} key={`featured-${article.id}`} className="mb-4">
                                    <Card className="featured-article-card h-100">
                                        <div className="featured-tag">Nổi bật</div>
                                        <div className="card-img-container">
                                            <Card.Img variant="top" src={article.image} />
                                        </div>
                                        <Card.Body>
                                            <Badge bg="primary" className="mb-2">{article.category}</Badge>
                                            <Card.Title>{article.title}</Card.Title>
                                            <Card.Text className="text-muted">{article.description}</Card.Text>
                                            <div className="article-meta">
                                                <span><FaClock /> {article.readingTime}</span>
                                                <span><FaEye /> {article.views}</span>
                                            </div>
                                        </Card.Body>
                                        <Card.Footer className="bg-white">
                                            <small className="text-muted">{article.date}</small>
                                            <a href={article.link} className="stretched-link"></a>
                                        </Card.Footer>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </>
                )}

                {/* Main Blog List */}
                <h2 className="section-title mb-4">
                    {selectedCategory === "Tất cả" ? "Tất cả bài viết" : `Bài viết về ${selectedCategory}`}
                    {searchTerm && ` - Kết quả tìm kiếm cho "${searchTerm}"`}
                </h2>

                {currentItems.length > 0 ? (
                    <>
                        <Row className="blog-grid">
                            {currentItems.map((article) => (
                                <Col lg={4} md={6} className="mb-4" key={article.id}>
                                    <Card className="blog-card h-100">
                                        <div className="card-img-container">
                                            <Card.Img variant="top" src={article.image} alt={article.title} />
                                            <div className="card-img-overlay">
                                                <Badge bg="primary" pill>{article.category}</Badge>
                                            </div>
                                        </div>
                                        <Card.Body>
                                            <Card.Title>{article.title}</Card.Title>
                                            <Card.Text>{article.description}</Card.Text>
                                            <div className="article-meta">
                                                <span><FaClock /> {article.readingTime}</span>
                                                <span><FaEye /> {article.views}</span>
                                            </div>
                                        </Card.Body>
                                        <Card.Footer className="bg-white">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <small className="text-muted">{article.date}</small>
                                                <a href={article.link} className="read-more">Xem thêm »</a>
                                            </div>
                                        </Card.Footer>
                                    </Card>
                                </Col>
                            ))}
                        </Row>

                        {/* Pagination */}
                        <div className="pagination-container">
                            <ReactPaginate
                                previousLabel={"« Trước"}
                                nextLabel={"Sau »"}
                                breakLabel={"..."}
                                pageCount={pageCount}
                                marginPagesDisplayed={1}
                                pageRangeDisplayed={2}
                                onPageChange={handlePageClick}
                                containerClassName={"pagination"}
                                pageClassName={"page-item"}
                                pageLinkClassName={"page-link"}
                                previousClassName={"page-item"}
                                previousLinkClassName={"page-link"}
                                nextClassName={"page-item"}
                                nextLinkClassName={"page-link"}
                                breakClassName={"page-item"}
                                breakLinkClassName={"page-link"}
                                activeClassName={"active"}
                            />
                        </div>
                    </>
                ) : (
                    <div className="no-results">
                        <img src="/img/no-results.svg" alt="Không có kết quả" className="no-results-img" />
                        <h3>Không tìm thấy bài viết phù hợp</h3>
                        <p>Vui lòng thử lại với từ khóa khác hoặc chọn danh mục khác</p>
                    </div>
                )}
            </Container>
        </>
    );
}

export default Blog;