export default function Nav({ links, switchLabel, onSwitch, onHome }) {
  return (
    <nav className="nav">
      <div className="container">
        <button className="nav-logo" onClick={onHome}>
          mf<span>.</span>
        </button>
        <ul className="nav-links">
          <li>
            <button className="nav-home-link" onClick={onHome}>
              Home
            </button>
          </li>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <button className="nav-switch" onClick={onSwitch}>
          {switchLabel}
        </button>
      </div>
    </nav>
  );
}
