import { useState } from 'react';

export default function Profile({ user, setUser }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(user);

  const save = () => {
    setUser(form);
    localStorage.setItem('kenyaHeartsUser', JSON.stringify(form));
    setEditing(false);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow">
      <h2 className="text-3xl font-bold mb-6 text-kenya-green">Your Profile</h2>
      <div className="flex gap-6">
        <img src={user.photo} alt="" className="w-40 h-48 object-cover rounded-lg" />
        <div className="flex-1">
          {editing ? (
            <div className="space-y-3">
              <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full p-2 border rounded" />
              <textarea value={form.bio} onChange={e => setForm({...form, bio: e.target.value})} className="w-full p-2 border rounded" rows="3" />
              <input value={form.county} onChange={e => setForm({...form, county: e.target.value})} className="w-full p-2 border rounded" />
              <button onClick={save} className="bg-kenya-green text-white px-4 py-2 rounded">Save</button>
            </div>
          ) : (
            <>
              <h3 className="text-2xl font-bold">{user.name}, {user.age}</h3>
              <p className="text-kenya-green">{user.county} • {user.gender}</p>
              <p className="mt-2">{user.bio}</p>
              <p className="mt-1 text-sm">Tribe: {user.tribe || 'Not specified'} | Religion: {user.religion}</p>
              <div className="mt-2 flex flex-wrap gap-1">
                {user.interests?.map(i => <span key={i} className="bg-gray-200 px-2 py-1 rounded text-sm">{i}</span>)}
              </div>
              <button onClick={() => setEditing(true)} className="mt-4 text-kenya-red underline">Edit Profile</button>
            </>
          )}
        </div>
      </div>
      <div className="mt-8 p-4 bg-yellow-50 rounded">
        <h4 className="font-bold">Safety & Reports</h4>
        <p className="text-sm">If someone makes you uncomfortable, use the report button (coming soon). Never share personal details too early. Meet in public places.</p>
      </div>
      <div className="mt-4 p-4 bg-green-50 rounded">
        <h4 className="font-bold">Premium (Coming Soon)</h4>
        <p className="text-sm">Unlimited likes, see who liked you, boost profile. Pay securely with M-Pesa.</p>
      </div>
    </div>
  );
}
