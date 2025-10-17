import React from "react";

const ProductDetail = ({ product, onClose, closeIcon }) => {
  if (!product) return null; // Nếu không có sản phẩm, không hiển thị gì

  return (
    <div className="detail_container">
      <div className="detail_content">
        <img src={closeIcon} className="closeIcon" onClick={onClose} alt="Close icon" />
        <div className="detail_info">
          <div className="img-box">
            <img src={product.image} alt={product.title} />
          </div>
          <div className="product_detail">
            <h3>{product.title}</h3>
            <h2>${product.price}</h2>
            <p>{product.description}</p>
            <button className="Add">Add</button>
            <button className="Buy">Buy</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
