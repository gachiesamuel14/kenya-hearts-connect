import { useState, useEffect } from 'react';
import { mockUsers, counties } from '../data/mockUsers';

export default function Discover({ user, onMatch }) {
  const [filters, setFilters] = useState({
    county: user.county || 'All',
    minAge: 18,
    maxAge: 50,
    tribe: '',
    interests: ''
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [liked, setLiked] = useState([]);
  const [locationStatus, setLocationStatus] = useState('Requesting location...');

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocationStatus(`Location: ${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)} (demo nearby)`),
        () => setLocationStatus('Location permission denied — using county filter')
      );
    }
  }, []);

  const filtered = mockUsers.filter(u => {
    if (filters.county !== 'All' && u.county !== filters.county) return false;
    if (u.age < filters.minAge || u.age > filters.maxAge) return false;
    if (filters.tribe && !u.tribe.toLowerCase().includes(filters.tribe.toLowerCase())) return false;
    if (filters.interests && !u.interests.some(i => i.toLowerCase().includes(filters.interests.toLowerCase()))) return false;
    return true;
  });

  const current = filtered[currentIndex % filtered.length] || null;

  const handleLike = () => {
    if (!current) return;
    setLiked([...liked, current.id]);
    // Simple match chance
    if (Math.random() > 0.4) {
      onMatch(current);
      alert(`It's a match with ${current.name}! ❤️`);
    }
    setCurrentIndex(i => i + 1);
  };

  const handlePass = () => {
    setCurrentIndex(i => i + 1);
  };

  if (!current) {
    return <div className="text-center py-20">No more profiles matching your filters. Try adjusting filters or check back later!</div>;
  }

  return (
    <div>
      <div className="bg-blue-50 p-3 rounded mb-4 text-sm">
        📍 {locationStatus} | Showing people in {filters.county === 'All' ? 'all Kenya' : filters.county}
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow mb-6 flex flex-wrap gap-4">
        <select value={filters.county} onChange={e => setFilters({...filters, county: e.target.value})} className="p-2 border rounded">
          {counties.map(c => <option key={c}>{c}</option>)}
        </select>
        <div className="flex items-center gap-2">
          Age: <input type="number" value={filters.minAge} onChange={e => setFilters({...filters, minAge: +e.target.value})} className="w-16 p-2 border rounded" />
          - <input type="number" value={filters.maxAge} onChange={e => setFilters({...filters, maxAge: +e.target.value})} className="w-16 p-2 border rounded" />
        </div>
        <input placeholder="Tribe" value={filters.tribe} onChange={e => setFilters({...filters, tribe: e.target.value})} className="p-2 border rounded" />
        <input placeholder="Interest" value={filters.interests} onChange={e => setFilters({...filters, interests: e.target.value})} className="p-2 border rounded" />
      </div>

      {/* Card */}
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        <img src={current.photo} alt={current.name} className="w-full h-96 object-cover" />
        <div className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold">{current.name}, {current.age}</h2>
              <p className="text-kenya-green font-semibold">{current.county} • {current.town} • ~{current.distance} km</p>
            </div>
            <span className="bg-gray-100 px-2 py-1 rounded text-sm">{current.lifestyle}</span>
          </div>
          <p className="mt-2 text-sm text-gray-600">{current.tribe} • {current.religion}</p>
          <p className="mt-3">{current.bio}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            {current.interests.map(i => (
              <span key={i} className="bg-kenya-green text-white px-3 py-1 rounded-full text-sm">{i}</span>
            ))}
          </div>
        </div>
        <div className="flex justify-around p-4 bg-gray-50">
          <button onClick={handlePass} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-4 px-8 rounded-full text-xl">✕ Pass</button>
          <button onClick={handleLike} className="bg-kenya-red hover:bg-red-700 text-white font-bold py-4 px-8 rounded-full text-xl">♥ Like</button>
        </div>
      </div>
    </div>
  );
}
