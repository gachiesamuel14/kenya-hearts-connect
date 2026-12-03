import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Discover from './pages/Discover';
import Profile from './pages/Profile';
import Matches from './pages/Matches';
import Login from './pages/Login';
import Home from './pages/Home';

function App() {
  const [user, setUser] = useState(null);
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('kenyaHeartsUser');
    if (saved) setUser(JSON.parse(saved));
    const savedMatches = localStorage.getItem('kenyaHeartsMatches');
    if (savedMatches) setMatches(JSON.parse(savedMatches));
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('kenyaHeartsUser', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('kenyaHeartsUser');
  };

  const addMatch = (matchedUser) => {
    const newMatches = [...matches, matchedUser];
    setMatches(newMatches);
    localStorage.setItem('kenyaHeartsMatches', JSON.stringify(newMatches));
  };

  return (
    <Router>
      <div className="min-h-screen">
        <nav className="bg-kenya-green text-white p-4 shadow-lg">
          <div className="container mx-auto flex justify-between items-center">
            <Link to="/" className="text-2xl font-bold flex items-center gap-2">
              <span>❤️</span> Kenya Hearts
            </Link>
            <div className="space-x-4">
              {user ? (
                <>
                  <Link to="/discover" className="hover:underline">Discover</Link>
                  <Link to="/matches" className="hover:underline">Matches ({matches.length})</Link>
                  <Link to="/profile" className="hover:underline">Profile</Link>
                  <button onClick={logout} className="bg-kenya-red px-3 py-1 rounded hover:bg-red-700">Logout</button>
                </>
              ) : (
                <Link to="/login" className="bg-white text-kenya-green px-4 py-2 rounded font-semibold">Login / Join</Link>
              )}
            </div>
          </div>
        </nav>

        <main className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/login" element={user ? <Navigate to="/discover" /> : <Login onLogin={login} />} />
            <Route path="/discover" element={user ? <Discover user={user} onMatch={addMatch} /> : <Navigate to="/login" />} />
            <Route path="/matches" element={user ? <Matches matches={matches} /> : <Navigate to="/login" />} />
            <Route path="/profile" element={user ? <Profile user={user} setUser={setUser} /> : <Navigate to="/login" />} />
          </Routes>
        </main>

        <footer className="bg-gray-800 text-white text-center p-6 mt-12">
          <p>Kenya Hearts Connect — Location-based matchmaking for Kenya</p>
          <p className="text-sm mt-2">Safety first. Report issues. Respect boundaries. Premium with M-Pesa coming soon.</p>
          <p className="text-xs mt-1 text-gray-400">Counties: Nairobi • Mombasa • Kisumu • Kiambu • Eldoret • and more</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
