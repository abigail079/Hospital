import { initials } from "../utils";

export default function PatientList({ patients }) {
  return (
    <section className="card">
      <div className="list-head">
        <div>
  <h2>Registered patients</h2>
          <small>{patients.length} patients</small>
        </div>
      </div>

      {patients.length === 0 ? (
        <p className="empty">No patients registered yet. Click "Register patient" to add one.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id}>
                <td data-label="Name">
                  <span className="avatar">{initials(p.name)}</span> {p.name}
                </td>
                <td data-label="Phone">{p.phone}</td>
                <td data-label="Email">{p.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}