import { useState } from 'react';

export default function Matches({ matches }) {
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState({});

  const sendMessage = (id, text) => {
    if (!text.trim()) return;
    setMessages({
      ...messages,
      [id]: [...(messages[id] || []), { from: 'me', text, time: new Date().toLocaleTimeString() }]
    });
  };

  return (
    <div className="flex gap-6">
      <div className="w-1/3 bg-white rounded-lg shadow p-4">
        <h2 className="text-2xl font-bold mb-4">Your Matches</h2>
        {matches.length === 0 ? (
          <p className="text-gray-500">No matches yet. Go discover!</p>
        ) : (
          matches.map(m => (
            <div
              key={m.id}
              onClick={() => setSelected(m)}
              className={`p-3 border-b cursor-pointer hover:bg-gray-50 ${selected?.id === m.id ? 'bg-green-50' : ''}`}
            >
              <div className="flex items-center gap-3">
                <img src={m.photo} alt="" className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-semibold">{m.name}</p>
                  <p className="text-sm text-gray-500">{m.county}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      <div className="w-2/3 bg-white rounded-lg shadow p-4 flex flex-col h-96">
        {selected ? (
          <>
            <h3 className="text-xl font-bold mb-2">Chat with {selected.name}</h3>
            <div className="flex-1 overflow-y-auto border rounded p-3 mb-3 bg-gray-50">
              {(messages[selected.id] || []).map((msg, i) => (
                <div key={i} className={`mb-2 ${msg.from === 'me' ? 'text-right' : ''}`}>
                  <span className={`inline-block px-3 py-2 rounded-lg ${msg.from === 'me' ? 'bg-kenya-green text-white' : 'bg-gray-200'}`}>
                    {msg.text}
                  </span>
                  <div className="text-xs text-gray-400">{msg.time}</div>
                </div>
              ))}
              {(!messages[selected.id] || messages[selected.id].length === 0) && (
                <p className="text-gray-400 text-center">Say hi! Real-time chat coming with backend.</p>
              )}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); sendMessage(selected.id, e.target.message.value); e.target.reset(); }} className="flex gap-2">
              <input name="message" placeholder="Type a message..." className="flex-1 p-2 border rounded" />
              <button type="submit" className="bg-kenya-green text-white px-4 rounded">Send</button>
            </form>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">Select a match to chat</div>
        )}
      </div>
    </div>
  );
}
