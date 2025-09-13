import React, { useState, useContext } from "react";
import './Admin.css'
import { CartContext } from '../../CartContext'

function Admin() {
  const { addProduct, products } = useContext(CartContext);

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.description) {
      alert("Please fill all fields");
      return;
    }
    addProduct({
      name: form.name,
      price: parseFloat(form.price),
      description: form.description,
    });
    setForm({ name: "", price: "", description: "" });
  };

  return (
    <div className="admin-container">
      <h2 className="admin-title">Admin Panel</h2>
      <form onSubmit={handleSubmit} className="admin-form">
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Price:</label>
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Description:</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
          />
        </div>
        <button type="submit">Add Product</button>
      </form>

     <div className="admin-products">
      <h3>All Products</h3>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - ${p.price} | {p.description}
          </li>
        ))}
      </ul>
     </div>
      
    </div>
  );
}

export default Admin;
