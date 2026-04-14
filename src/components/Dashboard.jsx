import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

function Dashboard({ data }) {
  const [searchDate, setSearchDate] = useState('');
  const [phaseFilter, setPhaseFilter] = useState('All');

  // Today's data for summary cards
  const today = new Date().toISOString().slice(0, 10);
  const todayData = data.find(d => d.date === today) || data[0];

  // Filter data based on search inputs
  const filteredData = useMemo(() => {
    let result = data;
    if (searchDate) {
      result = result.filter(d => d.date.includes(searchDate));
    }
    if (phaseFilter !== 'All') {
      result = result.filter(d => d.phaseName === phaseFilter);
    }
    return result;
  }, [data, searchDate, phaseFilter]);

  // Chart data
  const moonChartData = data.map(d => ({
    date: d.date,
    moonphase: d.phaseValue,
  }));

  const tempChartData = data.map(d => ({
    date: d.date,
    temperature: d.tempLow,
  }));

  const phaseOptions = ['All', 'New Moon', 'Waxing Crescent', 'First Quarter', 'Waxing Gibbous', 'Full Moon', 'Waning Gibbous', 'Last Quarter', 'Waning Crescent'];

  return (
    <div className="dashboard">
      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="card">
          <h2>New York</h2>
          <p className="card-sub">New York, USA</p>
        </div>
        <div className="card">
          <h2>{todayData?.tempLow} °F</h2>
          <p className="card-sub">Low Temp</p>
        </div>
        <div className="card">
          <h2>{todayData?.moonrise}</h2>
          <p className="card-sub">Moon Rise</p>
        </div>
        <div className="card">
          <h2 className="moon-emoji-large">{todayData?.emoji}</h2>
          <p className="card-sub">Moon Phase</p>
        </div>
      </div>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Enter Date"
          value={searchDate}
          onChange={(e) => setSearchDate(e.target.value)}
          className="filter-input"
        />
        <label className="filter-label">
          Moon Phase:
          <select
            value={phaseFilter}
            onChange={(e) => setPhaseFilter(e.target.value)}
            className="filter-select"
          >
            {phaseOptions.map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </label>
        <button className="search-btn" onClick={() => { setSearchDate(''); setPhaseFilter('All'); }}>
          Reset
        </button>
      </div>

      <div className="dashboard-body">
        {/* Data Table */}
        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Temperature</th>
                <th>Time</th>
                <th>Phase</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map(item => (
                <tr key={item.date}>
                  <td>{item.date}</td>
                  <td>{item.tempLow} °F</td>
                  <td>{item.moonrise}</td>
                  <td className="phase-cell">{item.emoji}</td>
                  <td>
                    <Link to={`/detail/${item.date}`} className="detail-link">🔗</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Charts */}
        <div className="charts-container">
          <div className="chart-box">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={moonChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 11 }} angle={-30} textAnchor="end" height={60} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  labelStyle={{ color: '#e2e8f0' }}
                  itemStyle={{ color: '#6ee7b7' }}
                />
                <Legend />
                <Line type="monotone" dataKey="moonphase" stroke="#6ee7b7" dot={{ r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-box">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={tempChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" stroke="#94a3b8" tick={{ fontSize: 11 }} angle={-30} textAnchor="end" height={60} />
                <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                  labelStyle={{ color: '#e2e8f0' }}
                  itemStyle={{ color: '#93c5fd' }}
                />
                <Legend />
                <Bar dataKey="temperature" fill="#93c5fd" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
