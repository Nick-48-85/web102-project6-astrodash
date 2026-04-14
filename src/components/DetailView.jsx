import { useParams, Link } from 'react-router-dom'

function DetailView({ data }) {
  const { date } = useParams();
  const item = data.find(d => d.date === date);

  if (!item) {
    return (
      <div className="detail-view">
        <div className="detail-card">
          <h2>Entry not found</h2>
          <p>No data available for {date}</p>
          <Link to="/" className="back-link">← Back to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-view">
      <Link to="/" className="back-link">← Back to Dashboard</Link>
      <div className="detail-card">
        <div className="detail-row">
          <span className="detail-label">Date:</span>
          <span className="detail-value">{item.date}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Phase:</span>
          <span className="detail-value">{item.emoji} {item.phaseName}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Illumination:</span>
          <span className="detail-value">{item.illumination}%</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Low Temp:</span>
          <span className="detail-value">{item.tempLow} °F</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">High Temp:</span>
          <span className="detail-value">{item.tempHigh} °F</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Moonrise:</span>
          <span className="detail-value">{item.moonrise}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Moonset:</span>
          <span className="detail-value">{item.moonset}</span>
        </div>
        <div className="detail-description">
          <span className="detail-label">Description:</span>
          <p>{item.description}</p>
        </div>
      </div>
    </div>
  );
}

export default DetailView
