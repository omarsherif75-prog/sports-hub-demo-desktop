function OverviewStory({ gym }) {
  return (
    <div className="overview-story">
      <h2 className="section__title">{gym.overview.title}</h2>
      <p>{gym.overview.text}</p>
    </div>
  );
}

export default OverviewStory;
