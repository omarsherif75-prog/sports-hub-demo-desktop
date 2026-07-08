import { eventLifecycleTabs } from "../../data/events/eventHubData.js";

function EventFilters({
  activeStatusTab,
  eventCounts,
  locationFilter,
  locationOptions,
  onLocationChange,
  onSearchChange,
  onStatusTabChange,
  searchQuery,
}) {
  return (
    <div className="events-filters" aria-label="Event explorer filters">
      <div className="events-filters__tabs" role="tablist" aria-label="Event status">
        {eventLifecycleTabs.map((tab) => (
          <button
            aria-selected={activeStatusTab === tab.id}
            className={
              activeStatusTab === tab.id
                ? "events-filter-tab is-active"
                : "events-filter-tab"
            }
            key={tab.id}
            onClick={() => onStatusTabChange(tab.id)}
            role="tab"
            type="button"
          >
            <span>{tab.label}</span>
            <strong>{eventCounts[tab.id] || 0}</strong>
          </button>
        ))}
      </div>

      <div className="events-filters__controls">
        <label className="events-search">
          <span>Search events</span>
          <input
            aria-label="Search by event name, city, venue, or host gym"
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search events, city, venue, or host"
            type="search"
            value={searchQuery}
          />
        </label>

        <label className="events-select">
          <span>Location</span>
          <select
            aria-label="Filter events by location"
            onChange={(event) => onLocationChange(event.target.value)}
            value={locationFilter}
          >
            <option value="all">All locations</option>
            {locationOptions.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}

export default EventFilters;
