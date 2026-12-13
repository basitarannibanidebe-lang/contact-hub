import { FaStar, FaEdit, FaTrash, FaEye } from "react-icons/fa";

function ContactCard({ contact, onDelete, onEdit, onToggleFavorite, onView }) {
  const initials = (contact.name || "?")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="contact-card">
      <button
        className="contact-avatar avatar-button"
        onClick={() => onView(contact)}
        aria-label={`View ${contact.name}`}
      >
        {initials}
      </button>

      <button
        className="contact-info contact-info-button"
        onClick={() => onView(contact)}
      >
        <h3>{contact.name}</h3>
        <p>{contact.email || "No email provided"}</p>
        <span>{contact.phone}</span>
      </button>

      <div className="contact-category">{contact.category}</div>

      <div className="contact-actions">
        <button
          className={`favorite-action ${contact.favorite ? "is-favorite" : ""}`}
          title={contact.favorite ? "Remove favourite" : "Add favourite"}
          onClick={() => onToggleFavorite(contact.id)}
        >
          <FaStar />
        </button>

        <button
          className="view-action"
          title="View details"
          onClick={() => onView(contact)}
        >
          <FaEye />
        </button>

        <button
          className="edit-action"
          title="Edit"
          onClick={() => onEdit(contact)}
        >
          <FaEdit />
        </button>

        <button
          className="delete-action"
          title="Delete"
          onClick={() => onDelete(contact.id)}
        >
          <FaTrash />
        </button>
      </div>
    </article>
  );
}

export default ContactCard;
