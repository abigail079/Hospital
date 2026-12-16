import { useState } from "react";

export default function PatientForm({ onSave }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, id: Date.now() });
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Full name
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="e.g. Ada Okafor"
          required
        />
      </label>

      <label>
        Phone number
        <input
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="08012345678"
          required
        />
      </label>

      <label>
        Email address
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="ada@example.com"
          required
        />
      </label>

      <button className="btn primary" type="submit">
        Register patient
      </button>
    </form>
  );
}