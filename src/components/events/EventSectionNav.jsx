import { eventSectionLinks } from "../../data/events/eventHubData.js";

function EventSectionNav() {
  return (
    <nav className="events-section-nav" aria-label="Selected event sections">
      {eventSectionLinks.map((link) => (
        <a href={`#${link.id}`} key={link.id}>
          {link.label}
        </a>
      ))}
    </nav>
  );
}

export default EventSectionNav;
