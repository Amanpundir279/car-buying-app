import React, { useState } from "react";
import axios from "axios";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    brand: "",
    desc: "",          // changed to match backend field name
    price: "",
    category: "",
    quantity: "",      // changed to match backend
    releaseDate: "",
    available: false,  // changed to match backend
  });
  const [image, setImage] = useState(null);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setProduct({ ...product, [name]: checked });
    } else {
      setProduct({ ...product, [name]: value });
    }
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0] || null);
  };

  const submitHandler = (event) => {
    event.preventDefault();

    // prepare payload with proper types
    const payload = {
      ...product,
      price: product.price === "" ? null : Number(product.price),
      quantity: product.quantity === "" ? null : Number(product.quantity),
      // releaseDate stays string (ISO date) — backend should parse it
    };

    const formData = new FormData();
    if (image) formData.append("imageFile", image);
    formData.append("product", new Blob([JSON.stringify(payload)], { type: "application/json" }));

    // Let Axios set Content-Type (it'll include boundary). Do NOT set Content-Type manually.
    axios
      .post("http://localhost:8080/api/product", formData)
      .then((response) => {
        console.log("Product added successfully:", response.data);
        alert("Product added successfully");
        // optional: reset form
        setProduct({
          name: "",
          brand: "",
          desc: "",
          price: "",
          category: "",
          quantity: "",
          releaseDate: "",
          available: false,
        });
        setImage(null);
      })
      .catch((error) => {
        console.error("Error adding product:", error);
        alert("Error adding product");
      });
  };

  return (
    <div className="container">
      <div className="center-container">
        <form className="row g-3 pt-5" onSubmit={submitHandler}>
          <div className="col-md-6">
            <label className="form-label"><h6>Name</h6></label>
            <input
              type="text"
              className="form-control"
              placeholder="Product Name"
              onChange={handleInputChange}
              value={product.name}
              name="name"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label"><h6>Brand</h6></label>
            <input
              type="text"
              name="brand"
              className="form-control"
              placeholder="Enter Brand"
              value={product.brand}
              onChange={handleInputChange}
              id="brand"
            />
          </div>

          <div className="col-12">
            <label className="form-label"><h6>Description</h6></label>
            <input
              type="text"
              className="form-control"
              placeholder="Add product description"
              value={product.desc}
              name="desc"
              onChange={handleInputChange}
              id="desc"
            />
          </div>

          <div className="col-5">
            <label className="form-label"><h6>Price</h6></label>
            <input
              type="number"
              className="form-control"
              placeholder="Eg: 1000000"
              onChange={handleInputChange}
              value={product.price}
              name="price"
              id="price"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label"><h6>Category</h6></label>
            <select
              className="form-select"
              value={product.category}
              onChange={handleInputChange}
              name="category"
              id="category"
            >
              <option value="">Select category</option>
              <option value="SUV">SUV</option>
              <option value="Sedan">Sedan</option>
              <option value="Hatchback">Hatchback</option>
              <option value="EV">EV</option>
              <option value="Sportscar">Sportscar</option>
            </select>
          </div>

          <div className="col-md-4">
            <label className="form-label"><h6>Quantity</h6></label>
            <input
              type="number"
              className="form-control"
              placeholder="Stock Remaining"
              onChange={handleInputChange}
              value={product.quantity}
              name="quantity"
              id="quantity"
            />
          </div>

          <div className="col-md-4">
            <label className="form-label"><h6>Release Date</h6></label>
            <input
              type="date"
              className="form-control"
              value={product.releaseDate}
              name="releaseDate"
              onChange={handleInputChange}
              id="releaseDate"
            />
          </div>

          <div className="col-md-4">
            <label className="form-label"><h6>Image</h6></label>
            <input
              className="form-control"
              type="file"
              onChange={handleImageChange}
              accept="image/*"
            />
          </div>

          <div className="col-12">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                name="available"
                id="gridCheck"
                checked={product.available}
                onChange={handleInputChange}
              />
              <label className="form-check-label">Product Available</label>
            </div>
          </div>

          <div className="col-12">
            <button type="submit" className="btn btn-primary">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;