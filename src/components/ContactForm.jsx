import { useState } from "react";
import {
  FaTimes,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLayerGroup,
} from "react-icons/fa";

function ContactForm({
  onClose,
  onSave,
  initialContact,
  categories,
  defaultCategory,
}) {
  const [formData, setFormData] = useState(() => ({
    name: initialContact?.name || "",
    email: initialContact?.email || "",
    phone: initialContact?.phone || "",
    category: initialContact?.category || defaultCategory || "Friends",
    notes: initialContact?.notes || "",
  }));

  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData((data) => ({
      ...data,
      [event.target.name]: event.target.value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      setError("Full name and phone number are required.");
      return;
    }

    onSave({
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      notes: formData.notes.trim(),
    });
  };

  return (
    <div className="form-overlay" onClick={onClose}>
      <div
        className="contact-form"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="form-header">
          <div>
            <h2>{initialContact ? "Edit Contact" : "Add New Contact"}</h2>

            <p>
              {initialContact
                ? "Update your contact information."
                : "Enter the details of your new connection."}
            </p>
          </div>

          <button className="close-form" onClick={onClose} aria-label="Close">
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="contact-name">Full Name *</label>

            <div className="input-wrapper">
              <FaUser />

              <input
                id="contact-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter full name"
                autoFocus
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="contact-email">Email Address</label>

            <div className="input-wrapper">
              <FaEnvelope />

              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email address"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="contact-phone">Phone Number *</label>

            <div className="input-wrapper">
              <FaPhone />

              <input
                id="contact-phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="contact-category">Category</label>

            <div className="input-wrapper">
              <FaLayerGroup />

              <select
                id="contact-category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="contact-notes">Additional Notes</label>

            <textarea
              id="contact-notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add something about this contact..."
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="form-buttons">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="save-btn">
              {initialContact ? "Update Contact" : "Save Contact"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
