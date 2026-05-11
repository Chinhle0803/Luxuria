import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';

import FilterBar from '../../components/Filterbar/Filterbar';
import { FaHeart, FaSearch } from 'react-icons/fa'; 

const categoryHeaders = {
  'nhan cau hon': {   
    image: '/img/nhan_cau_hon.png', 
    description: 'Nhẫn cầu hôn - Biểu tượng của lời hứa vĩnh cửu.',
    searchKey: 'Nhẫn cầu hôn'
  },
  'nhan cuoi': {
    image: '/img/nhan_cuoi.png', 
    description: 'Nhẫn cưới - Gắn kết yêu thương mãi mãi.',
    searchKey: 'Nhẫn cưới'
  },
  'nhan kim cuong': {
    image: '/img/kim_cuong.png', 
    description: 'Nhẫn kim cương - Đá quý tuyệt đẹp.',
    searchKey: 'Nhẫn kim cương'
  },
  'bong tai': {
    image: '/img/bong_tai_ecz.png', 
    description: 'Bông tai - Đá quý tuyệt đẹp.',
    searchKey: 'Bông tai'
  },
 'day chuyen vang': {
    image: '/img/day_chuyen_vang.png', 
    description: 'Dây chuyền vàng - Vẻ đẹp cổ điển.',
    searchKey: 'Dây chuyền vàng'
  },
  'dong ho kim cuong': {
    image: '/img/dong_ho_kim_cuong.png', 
    description: 'Đồng hồ kim cương - Đá quý tuyệt đẹp.',
    searchKey: 'Đồng hồ'
  },
  'trang suc moi': {
    image: '/img/trang_suc_moi.png', 
    description: 'Trang sức mới - Bộ sưu tập hiện đại nhất.',
    searchKey: '' 
  },
  'trang suc cuoi': {
    image: '/img/trang_suc_cuoi.jpg', 
    description: 'Trang sức cưới - Cho ngày trọng đại.',
    searchKey: 'Cưới'
  },
  'trang suc nam': {
    image: '/img/trang_suc_nam.jpg', 
    description: 'Trang sức nam - Phong cách lịch lãm.',
    searchKey: 'Nam'
  },
  'trang suc may man': {
    image: '/img/trang_suc_may_man.jpg', 
    description: 'Trang sức may mắn - Mang lại điều tốt lành.',
    searchKey: ''  // Hiển thị tất cả sản phẩm
  },
  'trang suc vang': {
    image: '/img/trang_suc_vang.jpg', 
    description: 'Trang sức vàng - Vẻ đẹp vĩnh cửu.',
    searchKey: 'Vàng'
  },
  'trang suc bac': {
    image: '/img/trang_suc_bac.jpg', 
    description: 'Trang sức bạc - Tinh tế và thanh lịch.',
    searchKey: 'Bạc'
  },
  default: {
    image: '/img/banner_product.jpg', 
    description: 'Sản phẩm độc đáo dành riêng cho bạn.',
    searchKey: ''
  },
};

const Product = () => {
  const { columnTitle, itemName } = useParams();
  const location = useLocation();
  const navigate = useNavigate(); 
  const [productList, setProductList] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [headerInfo, setHeaderInfo] = useState(categoryHeaders.default);
  const [visibleProducts, setVisibleProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [batchSize] = useState(20);
  const [wishlist, setWishlist] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const observer = useRef();
  const lastProductRef = useRef(null);

  function normalizeString(str) {
    if (!str) return '';
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/\s+/g, ' ')
      .trim();
  }

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const searchParams = new URLSearchParams(location.search);
        const searchQuery = searchParams.get('search');
        
        console.log('URL search:', location.search);
        console.log('Parsed search query:', searchQuery);
        
        if (searchQuery) {
          const decodedSearchQuery = decodeURIComponent(searchQuery);
          console.log('Decoded search query:', decodedSearchQuery);
          
          setSearchTerm(decodedSearchQuery);
          setHeaderInfo({
            image: categoryHeaders.default.image,
            description: categoryHeaders.default.description
          });
          
          const requestUrl = `http://localhost:3000/api/products?search=${encodeURIComponent(decodedSearchQuery)}`;
          console.log('API request URL:', requestUrl);
       
          const response = await fetch(requestUrl);
          const data = await response.json();
          

          if (data.length === 0) {
            console.log('No results found with exact search. Trying normalized search...');
            const normalizedSearchQuery = normalizeString(decodedSearchQuery);
            console.log('Normalized search query:', normalizedSearchQuery);
            
            const normalizedRequestUrl = `http://localhost:3000/api/products?search=${encodeURIComponent(normalizedSearchQuery)}`;
            console.log('Normalized API request URL:', normalizedRequestUrl);
            
            const normalizedResponse = await fetch(normalizedRequestUrl);
            const normalizedData = await normalizedResponse.json();
            
            console.log('Normalized search results:', normalizedData);
            setProductList(normalizedData);
            setFilteredProducts(normalizedData);
            setVisibleProducts(normalizedData.slice(0, batchSize));
          } else {
            console.log('Search results:', data);
            setProductList(data);
            setFilteredProducts(data);
            setVisibleProducts(data.slice(0, batchSize));
          }
        } else {
        
          const category = location.state?.category || itemName;
          const normalizedCategory = normalizeString(category);
          
          const categoryEntry = Object.entries(categoryHeaders).find(([key]) => key === normalizedCategory);
        
          let searchKey = category;
          if (categoryEntry) {
            const [_, headerInfo] = categoryEntry;
            if (headerInfo.searchKey !== undefined) {
              searchKey = headerInfo.searchKey;
            }
          }
          
          console.log('Category:', category);
          console.log('Search key for category:', searchKey);
          
          if (searchKey) {
        
            const requestUrl = `http://localhost:3000/api/products?search=${encodeURIComponent(searchKey)}`;
            console.log('Category search URL:', requestUrl);
            
            const response = await fetch(requestUrl);
            const data = await response.json();
            console.log('Category search results:', data);
            
            setProductList(data);
            setFilteredProducts(data);
            setVisibleProducts(data.slice(0, batchSize));
          } else {

            const response = await fetch('http://localhost:3000/api/products');
            const data = await response.json();
            console.log('All products:', data);
            
            setProductList(data);
            setFilteredProducts(data);
            setVisibleProducts(data.slice(0, batchSize));
          }
          
          setHeaderInfo(categoryHeaders[normalizedCategory] || categoryHeaders.default);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false); 
      }
    };

    fetchProducts();
  }, [location.search, location.state, itemName, batchSize]);

  const lastProductCallback = useCallback(node => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && visibleProducts.length < productList.length) {
        loadMoreProducts();
      }
    });
    
    if (node) observer.current.observe(node);
  }, [loading, visibleProducts.length, productList.length]);

  const loadMoreProducts = () => {
    setLoading(true);
    setTimeout(() => {
      const nextBatch = filteredProducts.slice(
        visibleProducts.length,
        visibleProducts.length + batchSize
      );
      setVisibleProducts(prev => [...prev, ...nextBatch]);
      setLoading(false);
    }, 500);
  };

  const handleProductClick = (product) => {
    navigate(`/product-detail/${product.id}`, { state: { product } });
  };

  const toggleWishlist = (e, productId) => {
    e.stopPropagation();
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    );
  };

  const category = location.state?.category || itemName;
  
  
  const handleFilterChange = (filters) => {
    let filtered = [...productList];
    
    
    if (filters.price) {
      const priceRange = filters.price.split('-').map(price => price.trim().replace(/\D/g, ''));
      if (priceRange.length === 2) {
        const [min, max] = priceRange;
        filtered = filtered.filter(product => {
          if (max && min) {
            return product.price >= Number(min) && product.price <= Number(max);
          } else if (min.includes('+')) {
            const minPrice = Number(min.replace('+', ''));
            return product.price >= minPrice;
          }
          return true;
        });
      } else if (priceRange[0].includes('+')) {
        const minPrice = Number(priceRange[0].replace('+', ''));
        filtered = filtered.filter(product => product.price >= minPrice);
      }
    }
    
    
    if (filters.collection) {
      filtered = filtered.filter(product => 
        normalizeString(product.category) === normalizeString(filters.collection)
      );
    }
    
    
    if (filters.gemstone) {
      filtered = filtered.filter(product => 
        product.details?.mainStoneType && 
        normalizeString(product.details.mainStoneType) === normalizeString(filters.gemstone)
      );
    }
    
   
    if (filters.metal) {
      filtered = filtered.filter(product => 
        product.details?.brand && 
        normalizeString(product.details.brand) === normalizeString(filters.metal)
      );
    }

    if (filters.size) {
      filtered = filtered.filter(product => 
        product.details?.size && 
        product.details.size === Number(filters.size)
      );
    }
    
    if (filters.sort) {
      if (filters.sort === 'Giá: Thấp đến Cao') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (filters.sort === 'Giá: Cao đến Thấp') {
        filtered.sort((a, b) => b.price - a.price);
      }
    }
    
    setFilteredProducts(filtered);
    setVisibleProducts(filtered.slice(0, batchSize));
  };

  return (
    <React.Fragment>
      <div className="category-banner py-5" style={{ 
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${headerInfo.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderBottom: '2px solid #d4af37',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '350px'
      }}>
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-md-8 text-center">
              <h1 className="display-5 fw-bold" style={{ color: '#ffffff', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
                {searchTerm ? ` ${searchTerm}` : (location.state?.category || itemName)}
              </h1>
              <div className="animated-description" style={{ 
                animation: 'moveUp 1.5s ease-out',
                marginTop: '20px'
              }}>
                <p className="lead" style={{ fontStyle: 'italic', color: '#ffffff', textShadow: '1px 1px 3px rgba(0,0,0,0.7)' }}>
                  {headerInfo.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes moveUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animated-description {
          animation: moveUp 1.5s ease-out;
        }
      `}</style>

      <div className="container my-5">
        <FilterBar onFilterChange={handleFilterChange} />
        
        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-4 mt-4" style={{justifyContent:"center"}}>
          {visibleProducts.length > 0 ? (
            visibleProducts.map((product, index) => {
              const isLastProduct = index === visibleProducts.length - 1;
              const ref = isLastProduct ? lastProductCallback : null;
              const isWishlisted = wishlist.includes(product.id);

              return (
                <div ref={ref} key={product.id} className="col">
                  <div 
                    className="card h-100 product-card border-0 shadow-sm rounded overflow-hidden"
                    style={{ transition: 'transform 0.3s, box-shadow 0.3s' }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    <div className="position-relative">
                      <img
                        src={product.image[0]}
                        alt={product.name}
                        className="card-img-top"
                        style={{ height: '260px', objectFit: 'cover' }}
                        onClick={() => handleProductClick(product)}
                      />
                      <div className="product-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" 
                        style={{ background: 'rgba(0,0,0,0.03)', opacity: 0, transition: 'opacity 0.3s' }}
                        onMouseOver={(e) => e.currentTarget.style.opacity = 1}
                        onMouseOut={(e) => e.currentTarget.style.opacity = 0}
                      >
                        <button 
                          className="btn btn-light rounded-circle me-2" 
                          onClick={() => handleProductClick(product)}
                          style={{ width: '40px', height: '40px' }}
                        >
                          <FaSearch />
                        </button>
                        <button 
                          className={`btn ${isWishlisted ? 'btn-danger' : 'btn-light'} rounded-circle`}
                          onClick={(e) => toggleWishlist(e, product.id)}
                          style={{ width: '40px', height: '40px' }}
                        >
                          <FaHeart />
                        </button>
                      </div>
                    </div>
                    <div className="card-body text-center" onClick={() => handleProductClick(product)}>
                      <h5 className="card-title" style={{ fontSize: '16px', fontWeight: '500' }}>
                        {product.name}
                      </h5>
                      <p className="card-text small text-uppercase text-muted mb-1">
                        {product.category || 'Trang sức cao cấp'}
                      </p>
                      <p className="card-text fw-bold" style={{ color: '#a38a66' }}>
                        {product.price.toLocaleString()} VNĐ
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-12 text-center py-5 d-flex justify-content-center align-items-center">
              <div className="py-5">
                <i className="fas fa-search fa-3x mb-3" style={{ color: '#d1c9bd' }}></i>
                <h4 style={{width:"350px"}}>Không tìm thấy sản phẩm</h4>
                <p className="text-muted">Vui lòng thử tìm kiếm với từ khóa khác hoặc duyệt qua danh mục khác.</p>
                
            
              </div>
            </div>
          )}
        </div>

        {loading && (
          <div className="text-center my-5">
            <div className="spinner-border" style={{ color: '#a38a66' }} role="status">
              <span className="visually-hidden">Đang tải...</span>
            </div>
          </div>
        )}

        {!loading && visibleProducts.length >= filteredProducts.length && filteredProducts.length > 0 && (
          <div className="text-center my-5">
            <p style={{ color: '#a38a66', fontStyle: 'italic' }}>Đã hiển thị tất cả sản phẩm</p>
          </div>
        )}
      </div>
    </React.Fragment>
  );
};

export default Product;