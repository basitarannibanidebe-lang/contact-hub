import {
  FaAddressBook,
  FaHome,
  FaUsers,
  FaStar,
  FaLayerGroup,
  FaCog,
} from "react-icons/fa";

function Sidebar({ activePage, onNavigate, displayName }) {
  const menuItems = [
    { name: "Overview", icon: <FaHome /> },
    { name: "All Contacts", icon: <FaUsers /> },
    { name: "Favourites", icon: <FaStar /> },
    { name: "Categories", icon: <FaLayerGroup /> },
  ];

  return (
    <aside className="sidebar">
      <div className="logo">
        <FaAddressBook className="logo-icon" />
        <h2>
          Contact<span>Hub</span>
        </h2>
      </div>

      <div className="sidebar-menu">
        <p className="menu-title">MENU</p>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`nav-link ${
                activePage === item.name ||
                (item.name === "Categories" &&
                  activePage.startsWith("Category: "))
                  ? "active"
                  : ""
              }`}
              onClick={() => onNavigate(item.name)}
            >
              {item.icon}
              <span>{item.name}</span>
            </button>
          ))}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <button
          className={`nav-link ${activePage === "Settings" ? "active" : ""}`}
          onClick={() => onNavigate("Settings")}
        >
          <FaCog />
          <span>Settings</span>
        </button>

        <div className="sidebar-footer">
          <div className="profile-avatar">
            {(displayName || "U").trim().charAt(0).toUpperCase()}
          </div>

          <div>
            <h4>{displayName || "My Account"}</h4>
            <p>Personal Workspace</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
