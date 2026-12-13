import { useState } from "react";
import StatCard from "./StatCard";
import ContactList from "./ContactList";

import {
  FaUsers,
  FaStar,
  FaLayerGroup,
  FaUserPlus,
  FaPlus,
  FaEdit,
  FaTrash,
  FaMoon,
  FaSun,
} from "react-icons/fa";

const DEFAULT_CATEGORIES = ["Friends", "Family", "Work", "Business", "Other"];

function Dashboard({
  contacts,
  displayedContacts,
  onDelete,
  onEdit,
  onToggleFavorite,
  onViewContact,
  searchTerm,
  activePage,
  onNavigate,
  categories,
  onAddCategory,
  onRenameCategory,
  onDeleteCategory,
  settings,
  onUpdateSettings,
  onClearContacts,
}) {
  const [newCategory, setNewCategory] = useState("");

  const favoriteCount = contacts.filter((contact) => contact.favorite).length;

  const categoryCount = new Set(contacts.map((contact) => contact.category))
    .size;

  const now = new Date();

  const recentCount = contacts.filter((contact) => {
    const date = new Date(contact.createdAt);

    return (
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  }).length;

  let pageContacts = displayedContacts;

  if (activePage === "Favourites") {
    pageContacts = displayedContacts.filter((contact) => contact.favorite);
  }

  if (activePage.startsWith("Category: ")) {
    pageContacts = displayedContacts.filter(
      (contact) => contact.category === activePage.slice(10),
    );
  }

  const createCategory = (event) => {
    event.preventDefault();

    if (onAddCategory(newCategory)) {
      setNewCategory("");
    }
  };

  return (
    <section className="dashboard">
      {activePage === "Overview" && (
        <>
          <div className="dashboard-heading">
            <h2>Dashboard Overview</h2>
            <p>Here's what's happening with your contacts.</p>
          </div>

          <div className="stats-grid">
            <StatCard
              title="Total Contacts"
              value={contacts.length}
              icon={<FaUsers />}
              description="All your saved contacts"
              color="purple"
            />

            <StatCard
              title="Favourites"
              value={favoriteCount}
              icon={<FaStar />}
              description="Your important connections"
              color="cyan"
            />

            <StatCard
              title="Categories"
              value={categoryCount}
              icon={<FaLayerGroup />}
              description="Your contact groups"
              color="green"
            />

            <StatCard
              title="Recently Added"
              value={recentCount}
              icon={<FaUserPlus />}
              description="Contacts added this month"
              color="pink"
            />
          </div>

          <ContactList
            contacts={displayedContacts}
            onDelete={onDelete}
            onEdit={onEdit}
            onToggleFavorite={onToggleFavorite}
            onViewContact={onViewContact}
            searchTerm={searchTerm}
            page="Overview"
            onNavigate={onNavigate}
          />
        </>
      )}

      {activePage === "All Contacts" && (
        <ContactList
          contacts={pageContacts}
          onDelete={onDelete}
          onEdit={onEdit}
          onToggleFavorite={onToggleFavorite}
          onViewContact={onViewContact}
          searchTerm={searchTerm}
          page={activePage}
          onNavigate={onNavigate}
        />
      )}

      {activePage === "Favourites" && (
        <ContactList
          contacts={pageContacts}
          onDelete={onDelete}
          onEdit={onEdit}
          onToggleFavorite={onToggleFavorite}
          onViewContact={onViewContact}
          searchTerm={searchTerm}
          page={activePage}
          onNavigate={onNavigate}
        />
      )}

      {activePage.startsWith("Category: ") && (
        <ContactList
          contacts={pageContacts}
          onDelete={onDelete}
          onEdit={onEdit}
          onToggleFavorite={onToggleFavorite}
          onViewContact={onViewContact}
          searchTerm={searchTerm}
          page={activePage}
          onNavigate={onNavigate}
        />
      )}

      {activePage === "Categories" && (
        <section className="categories-page">
          <div className="dashboard-heading">
            <h2>Contact Categories</h2>
            <p>
              Select a category to view its contacts. You can also create and
              manage your own categories.
            </p>
          </div>

          <form className="add-category-form" onSubmit={createCategory}>
            <input
              value={newCategory}
              onChange={(event) => setNewCategory(event.target.value)}
              placeholder="Create a category..."
              aria-label="New category name"
              maxLength={30}
            />

            <button type="submit" className="save-btn">
              <FaPlus /> Add Category
            </button>
          </form>

          <div className="categories-grid">
            {categories.map((category) => {
              const count = contacts.filter(
                (contact) => contact.category === category,
              ).length;

              const isDefault = DEFAULT_CATEGORIES.includes(category);

              return (
                <article className="category-card" key={category}>
                  <button
                    className="category-open"
                    onClick={() => onNavigate(`Category: ${category}`)}
                  >
                    <div className="category-card-icon">
                      <FaLayerGroup />
                    </div>

                    <h3>{category}</h3>

                    <p>
                      {count} {count === 1 ? "contact" : "contacts"}
                    </p>

                    <span className="category-open-hint">View contacts →</span>
                  </button>

                  <div className="category-manage">
                    {!isDefault && (
                      <>
                        <button
                          title="Rename category"
                          onClick={() => {
                            const next = window.prompt(
                              `Rename ${category} to:`,
                              category,
                            );

                            if (next !== null) {
                              onRenameCategory(category, next);
                            }
                          }}
                        >
                          <FaEdit />
                        </button>

                        <button
                          title="Delete category"
                          onClick={() => onDeleteCategory(category)}
                        >
                          <FaTrash />
                        </button>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {activePage === "Settings" && (
        <section className="settings-page">
          <div className="dashboard-heading">
            <h2>Settings</h2>
            <p>Personalise Contact Hub and manage your saved information.</p>
          </div>

          <div className="settings-layout">
            <section className="settings-card">
              <h3>Personal Preferences</h3>

              <div className="setting-row">
                <div>
                  <strong>Display name</strong>
                  <p>This name appears in your sidebar.</p>
                </div>

                <input
                  className="settings-input"
                  value={settings.displayName}
                  maxLength={35}
                  onChange={(event) =>
                    onUpdateSettings({
                      displayName: event.target.value,
                    })
                  }
                />
              </div>

              <div className="setting-row">
                <div>
                  <strong>Default contact category</strong>
                  <p>Preselected when adding a contact.</p>
                </div>

                <select
                  className="settings-input"
                  value={settings.defaultCategory}
                  onChange={(event) =>
                    onUpdateSettings({
                      defaultCategory: event.target.value,
                    })
                  }
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="setting-row">
                <div>
                  <strong>Appearance</strong>
                  <p>Switch between dark and light themes.</p>
                </div>

                <button
                  className="theme-toggle"
                  onClick={() =>
                    onUpdateSettings({
                      theme: settings.theme === "dark" ? "light" : "dark",
                    })
                  }
                >
                  {settings.theme === "dark" ? (
                    <>
                      <FaSun /> Light mode
                    </>
                  ) : (
                    <>
                      <FaMoon /> Dark mode
                    </>
                  )}
                </button>
              </div>
            </section>

            <section className="settings-card danger-card">
              <h3>Data Management</h3>

              <p>
                Your contacts and preferences are saved in this browser using
                Local Storage.
              </p>

              <div className="setting-row">
                <div>
                  <strong>Clear all contacts</strong>
                  <p>Remove every saved contact from this browser.</p>
                </div>

                <button className="danger-btn" onClick={onClearContacts}>
                  Clear Contacts
                </button>
              </div>
            </section>

            <section className="settings-card">
              <h3>Application Information</h3>

              <div className="info-grid">
                <p>
                  <strong>Application</strong>
                  <span>Contact Hub</span>
                </p>

                <p>
                  <strong>Version</strong>
                  <span>1.0.0</span>
                </p>

                <p>
                  <strong>Storage</strong>
                  <span>Browser Local Storage</span>
                </p>

                <p>
                  <strong>Saved contacts</strong>
                  <span>{contacts.length}</span>
                </p>

                <p>
                  <strong>Categories</strong>
                  <span>{categories.length}</span>
                </p>
              </div>
            </section>
          </div>
        </section>
      )}
    </section>
  );
}

export default Dashboard;
