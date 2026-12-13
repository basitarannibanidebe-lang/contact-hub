import { FaSearch, FaBell, FaPlus } from "react-icons/fa";

function Header({
  activePage,
  onAddContact,
  searchTerm,
  onSearchChange,
  showAdd = true,
}) {
  const description =
    activePage === "Overview"
      ? "Manage your connections in one place."
      : activePage === "All Contacts"
        ? "View and manage all your saved contacts."
        : activePage === "Favourites"
          ? "Your most important connections."
          : activePage === "Categories"
            ? "Organise your contacts into groups."
            : activePage === "Settings"
              ? "Manage your application preferences."
              : `Contacts saved in ${activePage}.`;

  return (
    <header className="header">
      <div className="header-left">
        <h1>{activePage}</h1>
        <p>{description}</p>
      </div>

      <div className="header-right">
        <div className="search-box">
          <FaSearch />

          <input
            type="search"
            placeholder="Search contacts..."
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            aria-label="Search contacts"
          />
        </div>

        <div
          className="notification-indicator"
          title="Notifications appear here as messages"
        >
          <FaBell />
        </div>

        {showAdd && (
          <button className="add-contact-btn" onClick={onAddContact}>
            <FaPlus />
            <span>Add Contact</span>
          </button>
        )}
      </div>
    </header>
  );
}

export default Header;
