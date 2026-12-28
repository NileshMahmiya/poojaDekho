import React, { useState } from "react";

const AddPanditji = () => {
  const [formData, setFormData] = useState({ name: "", exp: "", spec: "", phone: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Registered Panditji: ${formData.name}`);
    setFormData({ name: "", exp: "", spec: "", phone: "" });
  };

  return (
    <div className="panel-card">
      <div className="panel-header">
        <h2>👨‍🏫 Register Panditji Profile</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="panditName">Full Name *</label>
            <input
              type="text"
              id="panditName"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Acharya Ved Prakash Shastri"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="experience">Years of Experience *</label>
            <input
              type="number"
              id="experience"
              value={formData.exp}
              onChange={(e) => setFormData({ ...formData, exp: e.target.value })}
              placeholder="e.g. 15"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="specialization">Specialization Vidhi *</label>
            <input
              type="text"
              id="specialization"
              value={formData.spec}
              onChange={(e) => setFormData({ ...formData, spec: e.target.value })}
              placeholder="e.g. Havan & Vastu Specialist"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              type="text"
              id="phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 98765 43210"
              required
            />
          </div>
        </div>

        <button type="submit" className="btn-action">+ Register Panditji</button>
      </form>
    </div>
  );
};

export default AddPanditji;