import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductDetail from "./ProductDetail"; 
import "./ProductList.scss";
import "./Productdetail.scss";
import closeIcon from './img/close.png';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Lấy dữ liệu từ API
  useEffect(() => {
    axios.get("https://vsport.onrender.com/api/product")
      .then(response => setProducts(response.data))
      .catch(error => console.error("Error fetching data:", error));
  }, []);

  // Hàm để lấy số lượng ngẫu nhiên
  const getRandomQuantity = () => Math.floor(Math.random() * 10) + 1;

  // Hàm mở trang chi tiết sản phẩm
  const openDetailPage = (product) => {
    setSelectedProduct(product);
    setIsDetailOpen(true);
  };

  // Hàm đóng trang chi tiết
  const closeDetailPage = () => {
    setIsDetailOpen(false);
    setSelectedProduct(null);
  };

  return (
    <>
      {/* Hiển thị chi tiết sản phẩm khi isDetailOpen = true */}
      {isDetailOpen && (
        <ProductDetail 
          product={selectedProduct} 
          onClose={closeDetailPage} 
          closeIcon={closeIcon} 
        />
      )}

      {/* Danh sách sản phẩm */}
      <div className="container">
        {products.map((product) => {
          const quantity = getRandomQuantity();
          return (
            <div key={product.id} className="box-product">
              <div className="content-box">
                <div className="img-box">
                  <img src={product.images[0].url} alt={product.name} />
                </div>
                <div className="detail">
                  <div className="info">
                    <h3>{product.name}</h3>
                    <p>Giá: ${product.price}</p>
                  </div>
                  <p className="quantity">Số lượng còn lại: {quantity}</p>
                </div>
                <button className="View" onClick={() => openDetailPage(product)}>View</button>
                {/* <button className="Buy">Buy</button>
                <button className="Add">Add</button> */}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default ProductList;
