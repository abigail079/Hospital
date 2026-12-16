export default function Stats({ appointments }) {
  const count = (status) => appointments.filter((a) => a.status === status).length;

  const cards = [
    { label: "Total appointments", value: appointments.length, color: "green" },
    { label: "Pending", value: count("Pending"), color: "orange" },
    { label: "Confirmed", value: count("Confirmed"), color: "teal" },
    { label: "Completed", value: count("Completed"), color: "blue" },
  ];

  return (
    <div className="stats">
      {cards.map((c) => (
        <div className="stat" key={c.label}>
          <span className={"dot " + c.color} />
          <div>
            <small>{c.label}</small>
            <strong>{c.value}</strong>
          </div>
        </div>
      ))}
    </div>
  );
}