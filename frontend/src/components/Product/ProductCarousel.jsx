import React, { useState } from 'react';
import { Carousel, Card, Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const ProductCarousel = ({ products }) => {
  const chunkSize = 4;
  const productChunks = [];
  const navigate = useNavigate(); 
  
  for (let i = 0; i < products.length; i += chunkSize) {
    productChunks.push(products.slice(i, i + chunkSize));
  }

  const [hoveredProducts, setHoveredProducts] = useState({});

  const handleMouseEnter = (productId) => {
    setHoveredProducts(prev => ({
      ...prev,
      [productId]: true
    }));
  };

  const handleMouseLeave = (productId) => {
    setHoveredProducts(prev => ({
      ...prev,
      [productId]: false
    }));
  };

  const handleProductClick = (product) => {
    navigate(`/product-detail/${product.id}`, { state: { product } });
  };

  return (
    <Container className="my-4">
      <Carousel 
        indicators={true} 
        interval={3000}
        className="bg-light py-4 rounded shadow-sm px-3"
      >
        {productChunks.map((chunk, chunkIndex) => (
          <Carousel.Item key={`chunk-${chunkIndex}`}>
            <Row className="justify-content-center">
              {chunk.map((product, productIndex) => (
                <Col 
                  key={`product-${chunkIndex}-${productIndex}-${product.id || productIndex}`} 
                  xs={12} 
                  sm={6} 
                  md={3} 
                  className="mb-3"
                >
                  <Card 
                    className="h-100 shadow-sm border-light hover-shadow cursor-pointer" 
                    onClick={() => handleProductClick(product)}
                  >
                    <div 
                      className="overflow-hidden" 
                      style={{ height: '200px', position: 'relative' }}
                      onMouseEnter={() => handleMouseEnter(product.id)}
                      onMouseLeave={() => handleMouseLeave(product.id)}
                    >
                      <Card.Img 
                        variant="top" 
                        src={hoveredProducts[product.id] && product.image.length > 1 
                          ? product.image[product.image.length - 1] 
                          : product.image[0]} 
                        alt={product.name}
                        className="h-100 w-100"
                        style={{ 
                          objectFit: 'cover', 
                          transition: 'transform 0.3s ease-in-out, opacity 0.3s',
                          transform: hoveredProducts[product.id] ? 'scale(1.1)' : 'scale(1.0)'
                        }}
                      />
                    </div>
                    <Card.Body className="text-center">
                      <Card.Title className="fs-6 text-dark" style={{ minHeight: '40px' }}>{product.name}</Card.Title>
                      <Card.Text className="mb-0" style={{ color: '#FFD700' }}>{product.price.toLocaleString()} VNĐ</Card.Text>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Carousel.Item>
        ))}
      </Carousel>
    </Container>
  );
};

export default ProductCarousel;