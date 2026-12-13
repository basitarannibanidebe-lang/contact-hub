import ContactCard from "./ContactCard";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

function ContactList({
  contacts,
  onDelete,
  onEdit,
  onToggleFavorite,
  onViewContact,
  searchTerm,
  page = "Overview",
  onNavigate,
}) {
  const sorted = [...contacts].sort(
    (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0),
  );

  const shown = page === "Overview" ? sorted.slice(0, 5) : sorted;

  const heading =
    page === "Overview"
      ? "Recent Contacts"
      : page === "Favourites"
        ? "Favourite Contacts"
        : page.startsWith("Category: ")
          ? `${page.slice(10)} Contacts`
          : "All Contacts";

  return (
    <section className="contacts-section">
      {page.startsWith("Category: ") && (
        <button className="back-link" onClick={() => onNavigate("Categories")}>
          <FaArrowLeft />
          Back to categories
        </button>
      )}

      <div className="contacts-heading">
        <div>
          <h2>{searchTerm ? "Search Results" : heading}</h2>

          <p>
            {searchTerm
              ? `Results matching “${searchTerm}”`
              : "Manage your saved connections."}
          </p>
        </div>

        {page === "Overview" && (
          <button
            className="view-all-btn"
            onClick={() => onNavigate("All Contacts")}
          >
            View All <FaArrowRight />
          </button>
        )}
      </div>

      <div className="contacts-list">
        {shown.length ? (
          shown.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              onDelete={onDelete}
              onEdit={onEdit}
              onToggleFavorite={onToggleFavorite}
              onView={onViewContact}
            />
          ))
        ) : (
          <p className="empty-contacts">
            {searchTerm
              ? "No contacts match your search."
              : page === "Favourites"
                ? "You haven't added any favourites yet."
                : "No contacts available yet."}
          </p>
        )}
      </div>
    </section>
  );
}

export default ContactList;
