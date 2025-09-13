import React from "react";
import useLocalStorageState from "../hooks/useLocalStorageState";

export default function Reports() {
  const [sales] = useLocalStorageState("wings_sales", []);
  const [products] = useLocalStorageState("wings_products", []);

  const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0);

  return (
    <div className="card">
      <h2>Reports</h2>
      <div className="report-card">
        {totalRevenue > 0 ? (
          <p>We are making profit! Total Revenue: M{totalRevenue}</p>
        ) : (
          <p> No profit yet. Record sales to see revenue.</p>
        )}
      </div>

      <table className="simple-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Total Quantity</th>
            <th>Sold</th>
            <th>Revenue (M)</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => {
            const soldItems = sales.filter((s) => s.productName === p.name);
            const soldQty = soldItems.reduce((sum, s) => sum + s.qty, 0);
            const revenue = soldItems.reduce((sum, s) => sum + s.total, 0);

            return (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.quantity}</td>
                <td>{soldQty}</td>
                <td>{revenue}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
