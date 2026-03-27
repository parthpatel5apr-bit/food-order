//food-app/adminmenu
import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { FaPlus, FaImage, FaCloudUploadAlt, FaTrash, FaEdit } from "react-icons/fa";
import "./admin.css"; // Ensure your styling is linked

const AdminMenu = () => {
  const fileInputRef = useRef(null);
  const [menuItems, setMenuItems] = useState([]);
  const [imageFile, setImageFile] = useState(null); // Actual file for upload
  const [preview, setPreview] = useState("");      // URL for UI preview
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "Starters",
    price: "",
    description: ""
  });

  const API_URL = "http://localhost:5000/api/admin";
  const IMAGE_BASE_URL = "http://localhost:5000/uploads/";

  // Fetch items to display in the management list
  const fetchMenu = async () => {
    try {
      const res = await axios.get(`${API_URL}/all-items`);
      setMenuItems(res.data);
    } catch (err) {
      console.error("Error fetching menu:", err);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Create FormData to send file + text fields
    const data = new FormData();
    data.append("name", formData.name);
    data.append("category", formData.category);
    data.append("price", formData.price);
    data.append("description", formData.description);
    if (imageFile) data.append("image", imageFile);

    try {
      if (isEditing) {
        await axios.put(`${API_URL}/update-item/${editId}`, data);
        alert("Dish Updated!");
      } else {
        if (!imageFile) return alert("Please upload an image!");
        await axios.post(`${API_URL}/add-item`, data);
        alert("Dish Created!");
      }

      // Reset Form
      setFormData({ name: "", category: "Starters", price: "", description: "" });
      setImageFile(null);
      setPreview("");
      setIsEditing(false);
      fetchMenu(); // Refresh list
    } catch (err) {
      alert("Error saving dish: " + err.message);
    }
  };

  const deleteItem = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await axios.delete(`${API_URL}/delete-item/${id}`);
        fetchMenu();
      } catch (err) {
        alert("Delete failed");
      }
    }
  };

  const startEdit = (item) => {
    setIsEditing(true);
    setEditId(item._id);
    setFormData({
      name: item.name,
      category: item.category,
      price: item.price,
      description: item.description
    });
    setPreview(`${IMAGE_BASE_URL}${item.image}`);
    window.scrollTo(0, 0); // Scroll to form
  };

  return (
    <div className="manage-menu-container">
      {/* FORM SECTION */}
      <div className="modern-glass-card">
        <div className="card-header">
          <FaPlus className="red-icon" />
          <h3>{isEditing ? "Update Dish" : "Create New Dish"}</h3>
        </div>

        <form onSubmit={handleSubmit} className="admin-form-grid">
          <div className="input-row">
            <div className="input-group">
              <label>Item Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="input-group">
              <label>Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                <option>Starters</option>
                <option>Main Course</option>
                <option>Veg</option>
                <option>Non-Veg</option>
              </select>
            </div>
          </div>

          <div className="input-row">
            <div className="input-group">
              <label>Price (₹)</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
              />
            </div>
            <div className="input-group">
              <label>Image Upload</label>
              <div className="upload-box" onClick={() => fileInputRef.current.click()}>
                <FaImage />
                <span>{preview ? "Change Image" : "Click to Upload"}</span>
                <input
                  type="file"
                  hidden
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </div>
            </div>
          </div>

          {preview && (
            <div className="image-preview">
              <img src={preview} alt="preview" />
            </div>
          )}

          <div className="input-group full-width">
            <label>Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </div>

          <button type="submit" className="create-dish-btn">
            <FaCloudUploadAlt />
            {isEditing ? "Update Dish" : "Create Dish"}
          </button>
        </form>
      </div>

      {/* LIST SECTION: Update and Delete functionality */}
      <div className="menu-list-section">
        <h3>Existing Menu Items</h3>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {menuItems.map((item) => (
              <tr key={item._id}>
                <td>
                  <img src={`${IMAGE_BASE_URL}${item.image}`} className="admin-list-img" alt="" />
                </td>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>₹{item.price}</td>
                <td>
                  <button onClick={() => startEdit(item)} className="edit-icon-btn"><FaEdit /></button>
                  <button onClick={() => deleteItem(item._id)} className="delete-icon-btn"><FaTrash /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminMenu;