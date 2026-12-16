import { useState } from "react";

export default function AppointmentForm({ patients, onSave }) {
  const [form, setForm] = useState({ patient: "", date: "", time: "", reason: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...form, id: Date.now(), status: "Pending" });
  };


  if (patients.length === 0) {
    return <p className="empty">Register a patient first, then you can book an appointment.</p>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Patient name
        <select name="patient" value={form.patient} onChange={handleChange} required>
          <option value="">Select a patient</option>
          {patients.map((p) => (
            <option key={p.id} value={p.name}>
              {p.name}
            </option>
          ))}
        </select>
      </label>

      <div className="row">
        <label>
          Date
          <input name="date" type="date" value={form.date} onChange={handleChange} required />
        </label>
        <label>
          Time
          <input name="time" type="time" value={form.time} onChange={handleChange} required />
        </label>
      </div>

      <label>
        Reason for visit
        <input
          name="reason"
          value={form.reason}
          onChange={handleChange}
          placeholder="e.g. 🩺⚕ sRoutine Screening"
          required
        /> 
      </label>

      <button className="btn primary" type="submit">
        Book appointment
      </button>
    </form>
  );
}