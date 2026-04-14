function AboutView() {
  return (
    <div className="about-view">
      <div className="about-card">
        <h1>About AstroDash</h1>
        <p className="about-author">Created by Nicholas Campos | Z23649409</p>
        <p>
          AstroDash is an astronomical data dashboard that tracks moon phases
          and weather data for New York City. The dashboard displays daily
          temperature readings alongside calculated lunar phase information.
        </p>
        <h2>Data Sources</h2>
        <p>
          Weather data is fetched from the <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo API</a>,
          a free weather API that requires no API key. Moon phase data is calculated
          using the synodic month cycle relative to a known new moon reference date.
        </p>
        <h2>Features</h2>
        <ul>
          <li>Daily temperature and moon phase tracking</li>
          <li>Interactive line chart showing moon phase cycle</li>
          <li>Bar chart displaying temperature trends</li>
          <li>Detailed view for each date entry</li>
          <li>Filter by date or moon phase</li>
        </ul>
        <h2>Built With</h2>
        <ul>
          <li>React + Vite</li>
          <li>React Router</li>
          <li>Recharts</li>
          <li>Open-Meteo API</li>
        </ul>
      </div>
    </div>
  );
}

export default AboutView
