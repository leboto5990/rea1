import React, { useState } from "react";

function Sales() {
  // Initial products with stock & price
  const [products, setProducts] = useState([
    { name: "Papa", quantity: 20, price: 15 },
    { name: "Moroho le Nama", quantity: 15, price: 30 },
    { name: "Drinks", quantity: 25, price: 10 },
    { name: "Motoho", quantity: 10, price: 8 }
  ]);

  const [selected, setSelected] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [sales, setSales] = useState([]);

  const handleBuy = () => {
    if (!selected) return alert("Select a product!");

    const index = products.findIndex(p => p.name === selected.name);
    if (products[index].quantity < quantity) {
      return alert("Not enough stock!");
    }

    const updatedProducts = [...products];
    updatedProducts[index].quantity -= quantity;
    setProducts(updatedProducts);

    setSales([
      ...sales,
      { product: selected.name, quantity, amount: selected.price * quantity }
    ]);
    setQuantity(1);
    setSelected(null);
  };

  return (
    <div>
      <h1>Sales</h1>

      {/* Product Selector */}
      <select
        value={selected ? selected.name : ""}
        onChange={(e) => {
          const product = products.find(p => p.name === e.target.value);
          setSelected(product || null);
        }}
      >
        <option value="">Select Product</option>
        {products.map(p => (
          <option key={p.name} value={p.name}>
            {p.name} (Stock: {p.quantity}, Price: {p.price})
          </option>
        ))}
      </select>

      {/* Quantity Input */}
      <input
        type="number"
        value={quantity}
        min="1"
        onChange={(e) => setQuantity(parseInt(e.target.value))}
      />

      <button onClick={handleBuy}>Buy</button>

      {/* Sales History Table */}
      <table border="1" cellPadding="5" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>Product</th>
            <th>Quantity</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((s, i) => (
            <tr key={i}>
              <td>{s.product}</td>
              <td>{s.quantity}</td>
              <td>{s.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Sales;
