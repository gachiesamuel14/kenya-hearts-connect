import { Link } from 'react-router-dom';

export default function Home({ user }) {
  return (
    <div className="text-center py-16">
      <h1 className="text-5xl font-bold text-kenya-green mb-4">Find Love Near You</h1>
      <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
        Location-based dating for Kenya. Connect with people in your county — Nairobi, Mombasa, Kisumu, Kiambu and beyond.
        Match by interests, tribe, lifestyle, and distance.
      </p>
      <div className="flex justify-center gap-4 mb-12">
        <div className="bg-white p-6 rounded-lg shadow-md w-64">
          <h3 className="font-bold text-lg mb-2">📍 Location Based</h3>
          <p>See people near you using GPS or county filter.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md w-64">
          <h3 className="font-bold text-lg mb-2">🇰🇪 Kenya First</h3>
          <p>Filters for tribe, religion, Sheng vibes, student/professional mode.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md w-64">
          <h3 className="font-bold text-lg mb-2">💬 Real Connections</h3>
          <p>Swipe, match, chat. Safety tools included.</p>
        </div>
      </div>
      {user ? (
        <Link to="/discover" className="bg-kenya-red text-white px-8 py-4 rounded-full text-xl font-bold hover:bg-red-700 inline-block">
          Start Discovering
        </Link>
      ) : (
        <Link to="/login" className="bg-kenya-red text-white px-8 py-4 rounded-full text-xl font-bold hover:bg-red-700 inline-block">
          Join Free
        </Link>
      )}
      <p className="mt-8 text-sm text-gray-500">Premium features (unlimited likes, see who liked you) coming with M-Pesa integration.</p>
    </div>
  );
}
