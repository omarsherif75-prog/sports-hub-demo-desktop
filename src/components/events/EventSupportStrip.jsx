function EventSupportStrip({ strip }) {
  if (!strip?.enabled) {
    return null;
  }

  return (
    <section className="events-support-strip" aria-labelledby="events-support-title">
      <div>
        <h2 id="events-support-title">{strip.title}</h2>
        <p>{strip.description}</p>
      </div>
      <div className="events-support-strip__slots" aria-label="Configurable partner placeholders">
        {strip.slots.map((slot) => (
          <span key={slot.id}>{slot.label}</span>
        ))}
      </div>
    </section>
  );
}

export default EventSupportStrip;
