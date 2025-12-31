import "../styles/navbar.css";

const Navbar = () => {
  const role = localStorage.getItem("role");
  const name = localStorage.getItem("name");

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="navbar">
      <h3>Task App</h3>

      <div className="nav-right">
        {name && <span>Hi, {name}</span>}

        {role === "admin" ? (
          <span className="badge-admin">ADMIN</span>
        ) : (
          <span className="badge-user">USER</span>
        )}

        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
