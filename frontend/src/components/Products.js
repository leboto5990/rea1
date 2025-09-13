import React, { useState, useEffect } from "react";
import useLocalStorageState from "../hooks/useLocalStorageState";

const STORAGE_VERSION = "v3";
const LOCAL_STORAGE_KEY = "app_products";

const defaultProducts = [
  { id: 1, name: "Espresso", price: 2.5, qty: 50, image: "https://images.unsplash.com/photo-1511920170033-f8396924c348" },
  { id: 2, name: "Cappuccino", price: 3.5, qty: 40, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93" },
  { id: 3, name: "Latte", price: 4.0, qty: 35, image: "https://images.unsplash.com/photo-1523942839745-7848d4b6b4d6" },
  { id: 4, name: "Croissant", price: 2.0, qty: 60, image: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b" },
  { id: 5, name: "Muffin", price: 2.5, qty: 45, image: "https://images.unsplash.com/photo-1604908176997-3f6a3a2c7b3c" },
  { id: 6, name: "Danish Pastry", price: 3.0, qty: 30, image: "https://images.unsplash.com/photo-1609400051730-0e7a4e3a14f8" },
  { id: 7, name: "Bagel", price: 2.0, qty: 50, image: "https://images.unsplash.com/photo-1608198093002-0c9e8f7a4f6a" },
  { id: 8, name: "Ham & Cheese Sandwich", price: 5.0, qty: 25, image: "https://images.unsplash.com/photo-1604908176997-3f6a3a2c7b3c" },
  { id: 9, name: "Fruit Salad", price: 4.5, qty: 20, image: "https://images.unsplash.com/photo-1572441710534-680c9f4b0d4f" },
  { id: 10, name: "Iced Coffee", price: 3.5, qty: 30, image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60" },
  { id: 11, name: "Strawberry Tart", price: 6.0, qty: 15, image: "https://images.unsplash.com/photo-1605478031469-3f6a3a2c7b3c" },
  { id: 12, name: "Berry Tart", price: 6.0, qty: 15, image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f" },
];

export default function Products() {
  const [products, setProducts] = useLocalStorageState(LOCAL_STORAGE_KEY, [], STORAGE_VERSION);
  const [form, setForm] = useState({ name: "", price: "", qty: 10, image: "" });

  // Ensure defaults load on first deploy
  useEffect(() => {
    if (products.length === 0) setProducts(defaultProducts);
  }, []);

  const addProduct = (e) => {
    e.preventDefault();
    const newProduct = {
      id: Date.now(),
      name: form.name,
      price: parseFloat(form.price),
      qty: parseInt(form.qty),
      image: form.image,
    };
    setProducts([...products, newProduct]);
    setForm({ name: "", price: "", qty: 10, image: "" });
  };

  const deleteProduct = (id) => setProducts(products.filter((p) => p.id !== id));
  const restockProduct = (id) => setProducts(products.map((p) => (p.id === id ? { ...p, qty: p.qty + 10 } : p)));

  return (
    <div>
      <h2>Products</h2>
      <form onSubmit={addProduct} className="inline-form">
        <input type="text" placeholder="Product Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
        <input type="number" placeholder="Quantity" value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} required />
        <input type="text" placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} required />
        <button type="submit">Add</button>
      </form>

      <div className="card-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p>Price: M{p.price.toFixed(2)}</p>
            <p>Stock: {p.qty}</p>
            <div className="card-actions">
              <button onClick={() => restockProduct(p.id)}>Restock +10</button>
              <button onClick={() => deleteProduct(p.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
