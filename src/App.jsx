import { useEffect, useMemo, useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import ContactForm from "./components/ContactForm";
import "./App.css";

const DEFAULT_CATEGORIES = ["Friends", "Family", "Work", "Business", "Other"];

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

function App() {
  const [contacts, setContacts] = useState(() => readStorage("contacts", []));
  const [categories, setCategories] = useState(() =>
    readStorage("contactHubCategories", DEFAULT_CATEGORIES),
  );

  const [settings, setSettings] = useState(() =>
    readStorage("contactHubSettings", {
      displayName: "My Account",
      defaultCategory: "Friends",
      theme: "dark",
    }),
  );

  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activePage, setActivePage] = useState("Overview");
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem("contactHubCategories", JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem("contactHubSettings", JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    if (!toast) return undefined;

    const timer = window.setTimeout(() => setToast(null), 3000);

    return () => window.clearTimeout(timer);
  }, [toast]);

  const notify = (message, type = "success") => {
    setToast({ message, type, id: Date.now() });
  };

  const filteredContacts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return contacts;

    return contacts.filter((contact) =>
      [
        contact.name,
        contact.email,
        contact.phone,
        contact.category,
        contact.notes,
      ].some((value) => (value || "").toLowerCase().includes(query)),
    );
  }, [contacts, searchTerm]);

  const openAddForm = () => {
    setEditingContact(null);
    setShowForm(true);
  };

  const saveContact = (data) => {
    if (editingContact) {
      setContacts((items) =>
        items.map((item) =>
          item.id === editingContact.id
            ? {
                ...item,
                ...data,
                id: item.id,
                createdAt: item.createdAt,
              }
            : item,
        ),
      );

      notify(`${data.name} updated successfully.`);
    } else {
      setContacts((items) => [
        ...items,
        {
          ...data,
          id: Date.now(),
          favorite: false,
          createdAt: new Date().toISOString(),
        },
      ]);

      notify(`${data.name} added to your contacts.`);
    }

    setShowForm(false);
    setEditingContact(null);
  };

  const deleteContact = (id) => {
    const contact = contacts.find((item) => item.id === id);

    if (
      !contact ||
      !window.confirm(`Delete ${contact.name} from your contacts?`)
    ) {
      return;
    }

    setContacts((items) => items.filter((item) => item.id !== id));

    if (selectedContact?.id === id) {
      setSelectedContact(null);
    }

    notify(`${contact.name} deleted.`, "info");
  };

  const toggleFavorite = (id) => {
    const contact = contacts.find((item) => item.id === id);

    setContacts((items) =>
      items.map((item) =>
        item.id === id ? { ...item, favorite: !item.favorite } : item,
      ),
    );

    if (selectedContact?.id === id) {
      setSelectedContact((item) => ({
        ...item,
        favorite: !item.favorite,
      }));
    }

    notify(
      contact?.favorite ? "Removed from favourites." : "Added to favourites.",
      "info",
    );
  };

  const editContact = (contact) => {
    setSelectedContact(null);
    setEditingContact(contact);
    setShowForm(true);
  };

  const addCategory = (name) => {
    const cleanName = name.trim();

    if (!cleanName) return false;

    if (
      categories.some((item) => item.toLowerCase() === cleanName.toLowerCase())
    ) {
      notify("That category already exists.", "error");
      return false;
    }

    setCategories((items) => [...items, cleanName]);
    notify(`${cleanName} category created.`);

    return true;
  };

  const renameCategory = (oldName, newName) => {
    const cleanName = newName.trim();

    if (
      !cleanName ||
      categories.some((item) => item.toLowerCase() === cleanName.toLowerCase())
    ) {
      notify("Enter a unique category name.", "error");
      return;
    }

    setCategories((items) =>
      items.map((item) => (item === oldName ? cleanName : item)),
    );

    setContacts((items) =>
      items.map((item) =>
        item.category === oldName ? { ...item, category: cleanName } : item,
      ),
    );

    if (settings.defaultCategory === oldName) {
      setSettings((item) => ({
        ...item,
        defaultCategory: cleanName,
      }));
    }

    if (activePage === `Category: ${oldName}`) {
      setActivePage(`Category: ${cleanName}`);
    }

    notify(`Category renamed to ${cleanName}.`);
  };

  const deleteCategory = (name) => {
    if (DEFAULT_CATEGORIES.includes(name)) {
      notify("The five default categories cannot be deleted.", "error");
      return;
    }

    if (
      !window.confirm(
        `Delete the ${name} category? Its contacts will be moved to Other.`,
      )
    ) {
      return;
    }

    setCategories((items) => items.filter((item) => item !== name));

    setContacts((items) =>
      items.map((item) =>
        item.category === name ? { ...item, category: "Other" } : item,
      ),
    );

    if (settings.defaultCategory === name) {
      setSettings((item) => ({
        ...item,
        defaultCategory: "Other",
      }));
    }

    if (activePage === `Category: ${name}`) {
      setActivePage("Categories");
    }

    notify(`${name} category deleted.`, "info");
  };

  const updateSettings = (updates) => {
    setSettings((item) => ({ ...item, ...updates }));
  };

  const clearContacts = () => {
    if (!contacts.length) {
      notify("There are no contacts to clear.", "info");
      return;
    }

    if (
      !window.confirm(
        "This will permanently remove all saved contacts from this browser. Continue?",
      )
    ) {
      return;
    }

    setContacts([]);
    setSelectedContact(null);
    notify("All contacts have been cleared.", "info");
  };

  return (
    <div className={`app ${settings.theme === "light" ? "light-theme" : ""}`}>
      <Sidebar
        activePage={activePage}
        onNavigate={(page) => {
          setActivePage(page);
          setSearchTerm("");
        }}
        displayName={settings.displayName}
      />

      <main className="main-content">
        <Header
          activePage={
            activePage.startsWith("Category: ")
              ? activePage.replace("Category: ", "")
              : activePage
          }
          onAddContact={openAddForm}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          showAdd={activePage !== "Settings"}
        />

        <Dashboard
          contacts={contacts}
          displayedContacts={filteredContacts}
          onDelete={deleteContact}
          onEdit={editContact}
          onToggleFavorite={toggleFavorite}
          searchTerm={searchTerm}
          activePage={activePage}
          onNavigate={setActivePage}
          onViewContact={setSelectedContact}
          categories={categories}
          onAddCategory={addCategory}
          onRenameCategory={renameCategory}
          onDeleteCategory={deleteCategory}
          settings={settings}
          onUpdateSettings={updateSettings}
          onClearContacts={clearContacts}
          onNotify={notify}
        />
      </main>

      {showForm && (
        <ContactForm
          onClose={() => {
            setShowForm(false);
            setEditingContact(null);
          }}
          onSave={saveContact}
          initialContact={editingContact}
          categories={categories}
          defaultCategory={settings.defaultCategory}
        />
      )}

      {selectedContact && (
        <div className="modal-overlay" onClick={() => setSelectedContact(null)}>
          <section
            className="details-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedContact(null)}
              aria-label="Close"
            >
              ×
            </button>

            <div className="details-avatar">
              {selectedContact.name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </div>

            <h2>{selectedContact.name}</h2>

            <span className="details-category">{selectedContact.category}</span>

            <div className="details-fields">
              <p>
                <strong>Email</strong>
                <span>{selectedContact.email || "Not provided"}</span>
              </p>

              <p>
                <strong>Phone</strong>
                <span>{selectedContact.phone}</span>
              </p>

              <p>
                <strong>Notes</strong>
                <span>{selectedContact.notes || "No additional notes."}</span>
              </p>

              <p>
                <strong>Added</strong>
                <span>
                  {selectedContact.createdAt
                    ? new Date(selectedContact.createdAt).toLocaleDateString()
                    : "Unknown"}
                </span>
              </p>
            </div>

            <div className="details-actions">
              <button
                className="secondary-btn"
                onClick={() => toggleFavorite(selectedContact.id)}
              >
                {selectedContact.favorite
                  ? "Remove favourite"
                  : "Add to favourites"}
              </button>

              <button
                className="save-btn"
                onClick={() => editContact(selectedContact)}
              >
                Edit Contact
              </button>
            </div>
          </section>
        </div>
      )}

      {toast && (
        <div
          key={toast.id}
          className={`toast toast-${toast.type}`}
          role="status"
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default App;
