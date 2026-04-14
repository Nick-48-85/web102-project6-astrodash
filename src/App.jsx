import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import DetailView from './components/DetailView'
import AboutView from './components/AboutView'
import { fetchWeatherData, buildDataset } from './utils'

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const weather = await fetchWeatherData();
        const dataset = buildDataset(weather);
        setData(dataset);
      } catch (err) {
        console.error('Failed to fetch data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        {loading ? (
          <div className="loading">Loading astronomical data...</div>
        ) : (
          <Routes>
            <Route path="/" element={<Dashboard data={data} />} />
            <Route path="/detail/:date" element={<DetailView data={data} />} />
            <Route path="/about" element={<AboutView />} />
          </Routes>
        )}
      </main>
    </div>
  )
}

export default App
