import React from 'react';
import { useApp } from '../context/AppContext';
import { Bookmark, MessageCircle, Eye, Compass, Check } from 'lucide-react';
import { formatProductPrice, hasValidPrice, getPriceUnitLabel, resolveProductPriceUnit } from '../data/products';

export const ProductCard = ({ product }) => {
  const {
    inquiryItems,
    addToInquiry,
    removeFromInquiry,
    setSelectedProductModal,
    setRoomVisualizerProduct,
    sendSingleWhatsApp
  } = useApp();

  const isSaved = inquiryItems.some(item => item.id === product.id);

  const handleToggleInquiry = (e) => {
    e.stopPropagation();
    if (isSaved) {
      removeFromInquiry(product.id);
    } else {
      addToInquiry(product, 1);
    }
  };

  return (
    <article className="product-card" data-id={product.id}>
      {/* Product Image / Media Wrap */}
      <div
        className="product-media-wrap"
        onClick={() => setSelectedProductModal(product)}
      >
        <img
          src={product.image}
          alt={product.name}
          className="product-img"
          loading="lazy"
        />
        <span className="product-badge-tag">{product.badge || 'Handcrafted'}</span>
        {product.colorVariants && (
          <span className="product-variant-tag">2 Finishes</span>
        )}

        {/* Wishlist / Inquiry Toggle Button */}
        <button
          onClick={handleToggleInquiry}
          className={`product-quick-wish-btn ${isSaved ? 'saved' : ''}`}
          title={isSaved ? 'In Inquiry List (Click to Remove)' : 'Add to Inquiry List'}
          aria-label="Toggle Inquiry Item"
        >
          {isSaved ? <Check size={16} /> : <Bookmark size={16} />}
        </button>
      </div>

      {/* Body Details */}
      <div className="product-card-body">
        <div className="product-category-row">
          <span className="product-cat-name">{product.subcategory || product.category}</span>
          <span className="product-id-tag">{String(product.id).startsWith('FC-') ? product.id : `#${product.id}`}</span>
        </div>

        <h3
          className="product-title"
          onClick={() => setSelectedProductModal(product)}
        >
          {product.name}
        </h3>

        <div className="product-meta-pills">
          <span className="product-size-badge">
            <span>📏</span>
            <span>{product.size || 'Standard'}</span>
          </span>
          <span className="product-mat-badge">
            <span>🌿</span>
            <span>{product.material}</span>
          </span>
        </div>

        <p className="product-desc">{product.description}</p>

        <div className="product-price-row">
          <div className="price-tag-group">
            <span className="price-label">{hasValidPrice(product.price) ? 'Wholesale Price:' : 'Direct Wholesale:'}</span>
            <span className="price-val">
              {hasValidPrice(product.price) ? (
                <>{formatProductPrice(product.price)} <small className="price-tax">{getPriceUnitLabel(resolveProductPriceUnit(product))}</small></>
              ) : (
                'Price on Request'
              )}
            </span>
          </div>
          <button
            onClick={() => setRoomVisualizerProduct(product)}
            className="room-preview-btn"
            title="Preview inside a Room / Cafe"
          >
            <Compass size={14} />
            <span>Room View</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="product-card-actions">
          <button
            onClick={() => sendSingleWhatsApp(product)}
            className="btn-card-wa"
            title="Inquire on WhatsApp"
          >
            <MessageCircle size={16} />
            <span>WhatsApp Inquiry</span>
          </button>

          <div className="dual-card-btns">
            <button
              onClick={() => setSelectedProductModal(product)}
              className="btn-card-details"
            >
              <Eye size={14} />
              <span>Details</span>
            </button>
            <button
              onClick={handleToggleInquiry}
              className={`btn-card-inquiry-add ${isSaved ? 'active' : ''}`}
            >
              <span>{isSaved ? '✓ Added' : '+ Inquiry Cart'}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
