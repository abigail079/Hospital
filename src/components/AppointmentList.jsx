import { useState } from "react";
import { STATUSES, formatDate, formatTime, initials } from "../utils";

export default function AppointmentList({ appointments, onStatusChange, onDelete }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const visible = appointments.filter(
(a) =>
a.patient.toLowerCase().includes(search.toLowerCase()) &&
(statusFilter === "All" || a.status === statusFilter)
);

return (
<section className="card">
<div className="list-head">
<div>
<h2>Appointment list</h2>
<small>
{visible.length} of {appointments.length} appointments
</small>
</div>

<div className="filters">
<input
type="search"
placeholder="Search patient name"
value={search}
onChange={(e) => setSearch(e.target.value)}
/>
<select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
<option value="All">All statuses</option>
{STATUSES.map((s) => (
 <option key={s}>{s}</option>
))}
</select>
</div>
</div>

 {visible.length === 0 ? (
<p className="empty">No appointment records to show.</p>
 ) : (
  <table>
<thead>
<tr>
<th>Patient</th>
<th>Date &amp; time</th>
<th>Reason for visit</th>
<th>Status</th>
 <th></th>
</tr>
</thead>
<tbody>
 {visible.map((a) => (
<tr key={a.id}>
<td data-label="Patient">
<span className="avatar">{initials(a.patient)}</span> {a.patient}
</td>
 <td data-label="Date & time">
 {formatDate(a.date)}, {formatTime(a.time)}
</td>
<td data-label="Reason">{a.reason}</td>
<td data-label="Status">
<select
  className={"status " + a.status}
  value={a.status}
 onChange={(e) => onStatusChange(a.id, e.target.value)}
>
 {STATUSES.map((s) => (
<option key={s}>{s}</option>
))}
</select>
</td>
<td>
<button
className="icon-btn"
                    onClick={() => onDelete(a.id)}
                    aria-label="Delete appointment"
>
🗑
</button>
</td>
</tr>
))}
</tbody>
</table>
)}
</section>
);
}