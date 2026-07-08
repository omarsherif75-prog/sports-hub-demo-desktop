function ProfileTabs({ tabs = [], activeTab, onTabChange }) {
  const orderedTabs = [...tabs].sort(
    (a, b) => (a.displayOrder ?? a.display_order ?? 0) - (b.displayOrder ?? b.display_order ?? 0),
  );

  return (
    <div className="profile-tabs" role="tablist" aria-label="Gym profile sections">
      {orderedTabs.map((tab) => (
        <button
          className={tab.id === activeTab ? "profile-tabs__button is-active" : "profile-tabs__button"}
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={tab.id === activeTab}
          aria-controls={`${tab.id}-tab`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default ProfileTabs;
