import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: 'Female',
    county: 'Nairobi',
    bio: '',
    interests: '',
    tribe: '',
    religion: 'Christian'
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    let userData;
    if (isRegister) {
      userData = {
        ...form,
        id: Date.now(),
        interests: form.interests.split(',').map(i => i.trim()).filter(Boolean),
        photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop'
      };
    } else {
      // Demo user
      userData = {
        id: Date.now(),
        name: 'Demo User',
        age: 25,
        gender: 'Female',
        county: 'Nairobi',
        bio: 'Just exploring Kenya Hearts!',
        interests: ['Music', 'Travel'],
        tribe: 'Kikuyu',
        religion: 'Christian',
        photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop'
      };
    }
    onLogin(userData);
    navigate('/discover');
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg mt-8">
      <h2 className="text-3xl font-bold text-center mb-6 text-kenya-green">
        {isRegister ? 'Create Profile' : 'Welcome Back'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {isRegister && (
          <>
            <input
              type="text" placeholder="Full Name" required
              className="w-full p-3 border rounded"
              value={form.name} onChange={e => setForm({...form, name: e.target.value})}
            />
            <div className="flex gap-4">
              <input
                type="number" placeholder="Age" required min="18"
                className="w-1/2 p-3 border rounded"
                value={form.age} onChange={e => setForm({...form, age: e.target.value})}
              />
              <select className="w-1/2 p-3 border rounded" value={form.gender} onChange={e => setForm({...form, gender: e.target.value})}>
                <option>Female</option>
                <option>Male</option>
                <option>Other</option>
              </select>
            </div>
            <select className="w-full p-3 border rounded" value={form.county} onChange={e => setForm({...form, county: e.target.value})}>
              <option>Nairobi</option><option>Mombasa</option><option>Kisumu</option>
              <option>Kiambu</option><option>Eldoret</option><option>Nakuru</option>
            </select>
            <input
              type="text" placeholder="Tribe (optional)"
              className="w-full p-3 border rounded"
              value={form.tribe} onChange={e => setForm({...form, tribe: e.target.value})}
            />
            <select className="w-full p-3 border rounded" value={form.religion} onChange={e => setForm({...form, religion: e.target.value})}>
              <option>Christian</option><option>Muslim</option><option>Other</option>
            </select>
            <textarea
              placeholder="Bio" rows="3"
              className="w-full p-3 border rounded"
              value={form.bio} onChange={e => setForm({...form, bio: e.target.value})}
            />
            <input
              type="text" placeholder="Interests (comma separated)"
              className="w-full p-3 border rounded"
              value={form.interests} onChange={e => setForm({...form, interests: e.target.value})}
            />
          </>
        )}
        {!isRegister && (
          <p className="text-center text-gray-600">Demo mode — click below to enter with a sample profile or switch to register.</p>
        )}
        <button type="submit" className="w-full bg-kenya-green text-white py-3 rounded font-bold hover:bg-green-800">
          {isRegister ? 'Create Account & Start Matching' : 'Enter App (Demo)'}
        </button>
      </form>
      <button
        onClick={() => setIsRegister(!isRegister)}
        className="w-full mt-4 text-kenya-red underline"
      >
        {isRegister ? 'Already have an account? Login' : 'New here? Create Profile'}
      </button>
    </div>
  );
}
