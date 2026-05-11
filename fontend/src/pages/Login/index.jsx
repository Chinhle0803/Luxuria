import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { Container, Row, Col, Form, Button, Card, Alert, Toast, ToastContainer } from "react-bootstrap";
import { FaEnvelope, FaLock, FaUserPlus, FaEye, FaEyeSlash } from "react-icons/fa";
import { useAuth } from "../../contexts/AuthContext";
import "./Login.css";

function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const fromPath = location.state?.from || "/";
    const additionalState = location.state || {};
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const { login } = useAuth();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);
            await login(formData.email, formData.password);
            setShowSuccess(true);
            setTimeout(() => {
                navigate(fromPath, { state: { ...additionalState, loginSuccess: true } });
            }, 1500);
        } catch (err) { 
            setError("Sai tài khoản hoặc mật khẩu");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container fluid className="login-page">
            <ToastContainer position="top-end" className="p-3" style={{ zIndex: 9999 }}>
                <Toast 
                    onClose={() => setShowSuccess(false)} 
                    show={showSuccess} 
                    delay={1500} 
                    autohide 
                    bg="success"
                >
                    <Toast.Header>
                        <strong className="me-auto">Thông báo</strong>
                    </Toast.Header>
                    <Toast.Body className="text-white">Đăng nhập thành công!</Toast.Body>
                </Toast>
            </ToastContainer>

            <Row className="min-vh-100 align-items-center justify-content-center">
                <Col md={6} lg={4}>
                    <Card className="login-form">
                    <div className='logoWrapper'>
                        <h1 className='logoText'>
                            <span className='logoSymbol'>L</span>uxuria
                        </h1>
                        <span className='logoTagline'>Fine Jewelry</span>
              </div>
                        <Card.Body>
                            <Card.Title className="text-center mb-4">
                                <h2>Đăng nhập</h2>
                            </Card.Title>
                            {error && <Alert variant="danger">{error}</Alert>}
                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-4" controlId="formEmail">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Nhập email của bạn"
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4" controlId="formPassword">
                                    <Form.Label>Mật khẩu</Form.Label>
                                    <div className="password-input-container">
                                        <Form.Control
                                            type={showPassword ? "text" : "password"}
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Nhập mật khẩu của bạn"
                                            required
                                        />
                                        <span className="password-toggle-icon" onClick={togglePasswordVisibility}>
                                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                                        </span>
                                    </div>
                                </Form.Group>

                                <Button 
                                    variant="primary" 
                                    type="submit" 
                                    className="w-100 mb-4"
                                    disabled={loading}
                                >
                                    {loading ? "Đang đăng nhập..." : "Đăng nhập"}
                                </Button>

                                <div className="d-flex justify-content-between">
                                    <Card.Link href="/forgot-password" className="text-decoration-none">
                                        Quên mật khẩu?
                                    </Card.Link>
                                    <Card.Link as={Link} to="/register" className="text-decoration-none">
                                        <FaUserPlus className="me-1" />
                                        Đăng ký
                                    </Card.Link>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

export default Login;