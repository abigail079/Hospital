const links = ["Overview", "Appointments", "Patients"];

export default function Sidebar({ view, setView }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="logo">+</div>
        <div>
          <strong>Medora Health</strong>
          <small>Clinic workspace</small>
        </div>
      </div>

      <nav>
        {links.map((link) => (
          <button
            key={link}
            className={view === link ? "nav active" : "nav"}
            onClick={() => setView(link)}
          >
            {link}
          </button>
        ))}
      </nav>


    </aside>
  );
}