import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const UpdateProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [image, setImage] = useState(null);

  const [updateProduct, setUpdateProduct] = useState({
    id: null,
    name: "",
    desc: "",           // standardized name
    brand: "",
    price: "",
    category: "",
    releaseDate: "",
    available: false,   // standardized name
    quantity: "",       // standardized name
    imageName: null,
  });

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/api/product/${id}`);
        const p = response.data || {};

        // Map API fields to our standardized updateProduct shape:
        setProduct(p);
        setUpdateProduct({
          id: p.id ?? p.prodId ?? null,
          name: p.name ?? "",
          // API might send 'description' or 'desc' — handle both
          desc: p.desc ?? p.description ?? "",
          brand: p.brand ?? "",
          price: p.price ?? "",
          category: p.category ?? "",
          releaseDate: p.releaseDate ? p.releaseDate.split("T")?.[0] ?? p.releaseDate : "",
          available: p.available ?? p.productAvailable ?? false,
          quantity: p.quantity ?? p.stockQuantity ?? "",
          imageName: p.imageName ?? null,
        });

        // If API returned an imageName, fetch the image blob and convert to File for preview
        if (p.imageName) {
          try {
            const responseImage = await axios.get(
              `http://localhost:8080/api/product/${id}/image`,
              { responseType: "blob" }
            );
            const file = new File([responseImage.data], p.imageName, { type: responseImage.data.type });
            setImage(file);
          } catch (imgErr) {
            console.warn("Could not fetch image blob:", imgErr);
            setImage(null);
          }
        } else {
          setImage(null);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prepare payload with proper types
    const payload = {
      ...updateProduct,
      // ensure numbers are numbers (if empty, send null)
      price: updateProduct.price === "" ? null : Number(updateProduct.price),
      quantity: updateProduct.quantity === "" ? null : Number(updateProduct.quantity),
      // keep releaseDate as string (backend should parse)
    };

    const formData = new FormData();
    if (image) formData.append("imageFile", image);
    formData.append("product", new Blob([JSON.stringify(payload)], { type: "application/json" }));

    // Do NOT set Content-Type manually — axios/browser will set multipart boundary
    axios
      .put(`http://localhost:8080/api/product/${id}`, formData)
      .then(() => {
        alert("Product updated successfully!");
      })
      .catch((error) => {
        console.error("Error updating product:", error);
        alert("Failed to update product. Please try again.");
      });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setUpdateProduct({ ...updateProduct, [name]: checked });
    } else {
      setUpdateProduct({ ...updateProduct, [name]: value });
    }
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0] || null);
  };

  return (
    <div className="update-product-container">
      <div className="center-container" style={{ marginTop: "7rem" }}>
        <h1>Update Product</h1>
        <form className="row g-3 pt-1" onSubmit={handleSubmit}>
          <div className="col-md-6">
            <label className="form-label"><h6>Name</h6></label>
            <input
              type="text"
              className="form-control"
              placeholder={product.name}
              value={updateProduct.name}
              onChange={handleChange}
              name="name"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label"><h6>Brand</h6></label>
            <input
              type="text"
              name="brand"
              className="form-control"
              placeholder={product.brand}
              value={updateProduct.brand}
              onChange={handleChange}
              id="brand"
            />
          </div>

          <div className="col-12">
            <label className="form-label"><h6>Description</h6></label>
            <input
              type="text"
              className="form-control"
              placeholder={product.desc ?? product.description}
              name="desc"
              onChange={handleChange}
              value={updateProduct.desc}
              id="desc"
            />
          </div>

          <div className="col-5">
            <label className="form-label"><h6>Price</h6></label>
            <input
              type="number"
              className="form-control"
              onChange={handleChange}
              value={updateProduct.price}
              placeholder={product.price}
              name="price"
              id="price"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label"><h6>Category</h6></label>
            <select
              className="form-select"
              value={updateProduct.category}
              onChange={handleChange}
              name="category"
              id="category"
            >
              <option value="">Select category</option>
              <option value="SUV">SUV</option>
              <option value="Sedan">Sedan</option>
              <option value="Hatchback">Hatchback</option>
              <option value="EV">EV</option>
              <option value="Coupe">Coupe</option>
              <option value="Sportscar">Sportscar</option>
            </select>
          </div>

          <div className="col-md-4">
            <label className="form-label"><h6>Stock Quantity</h6></label>
            <input
              type="number"
              className="form-control"
              onChange={handleChange}
              placeholder={product.quantity ?? product.stockQuantity}
              value={updateProduct.quantity}
              name="quantity"
              id="quantity"
            />
          </div>

          <div className="col-md-8">
            <label className="form-label"><h6>Image</h6></label>
            <img
              src={image ? URL.createObjectURL(image) : ""}
              alt={product.imageName ?? "preview"}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                padding: "5px",
                margin: "0",
              }}
            />
            <input
              className="form-control"
              type="file"
              onChange={handleImageChange}
              placeholder="Upload image"
              name="imageFile"
              id="imageFile"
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
                checked={updateProduct.available}
                onChange={(e) =>
                  setUpdateProduct({ ...updateProduct, available: e.target.checked })
                }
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

export default UpdateProduct;