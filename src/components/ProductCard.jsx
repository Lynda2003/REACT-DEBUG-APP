import { useState } from "react";
function ProductCard({ name, price, description, inStock }) {
  const [quantity, setQuantity] = useState(1);
  const [total, setTotal] = useState(price * 1);

  const increase = () => {
    setQuantity(quantity + 1);

  };

  const decrease = () => {
    
    setQuantity(quantity - 1);
  };

  const addToCart = () => {
    if (!inStock) {
      alert("Produit non disponible !"); 
    }
    alert(`Ajouté au panier : ${quantity} x ${name} = ${total}€`);
  };

  return (
    <div className={`component-card product-card ${!inStock ? "out-of-stock" : ""}`}>
      <h2>Fiche Produit</h2>
      <div className="product-info">
        <h3>{name}</h3>
        <p className="description">{description}</p>
        {}
        <p className="price">Prix unitaire : {price}DT</p>
        <p className={`stock-status ${inStock ? "in-stock" : "out-of-stock-text"}`}>
          {inStock ? "En stock" : "Rupture de stock"}
        </p>
      </div>

      <div className="quantity-row">
        <button onClick={decrease} className="btn btn-danger btn-sm">−</button>
        <span className="quantity-display">{quantity}</span>
        <button onClick={increase} className="btn btn-primary btn-sm">+</button>
      </div>

      {}
      <p className="total">Total : {total}DT</p>

      <button
        onClick={addToCart}
        className="btn btn-primary btn-block"
        disabled={!inStock}
      >
        Ajouter au panier
      </button>
    </div>
  );
}

export default ProductCard;
