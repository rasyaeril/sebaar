import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { apiGet, apiPost } from '../lib/api';
import { getInitials } from '../lib/format';

export default function ChatPage() {
  const navigate = useNavigate();
  const { friendId } = useParams();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [friend, setFriend] = useState({ username: 'Friend' });
  const [currentUserId, setCurrentUserId] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('sebar_token');
    const storedUser = localStorage.getItem('sebar_user');
    if (!token || !storedUser) {
      navigate('/login');
      return;
    }

    setCurrentUserId(JSON.parse(storedUser).id.toString());
    loadConversation();
  }, [friendId, navigate]);

  const loadConversation = async () => {
    const result = await apiGet(`/messages/conversation/${friendId}`);
    if (result.success) {
      setMessages(result.conversation);
      if (result.conversation.length) {
        const conversation = result.conversation[0];
        setFriend({ username: conversation.sender_id.toString() === friendId ? conversation.sender_username : conversation.receiver_username });
      }
    }
  };

  const handleSend = async () => {
    if (!text.trim()) return;
    const result = await apiPost('/messages/send', { receiverId: friendId, text });
    if (result.success) {
      setText('');
      loadConversation();
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
        <button type="button" className="secondary-button" style={{ minWidth: 'auto' }} onClick={() => navigate('/messages')}>
          ←
        </button>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#f4a0a0', color: '#fff', display: 'grid', placeItems: 'center', margin: '0 auto 8px' }}>
            {getInitials(friend.username)}
          </div>
          <div style={{ fontWeight: 700 }}>{friend.username}</div>
          <div style={{ fontSize: 12, color: '#9b6471' }}>Online</div>
        </div>
        <div style={{ width: 48 }} />
      </div>
      <div style={{ minHeight: 320, marginBottom: 16 }}>
        {messages.map((message) => {
          const isSender = message.sender_id.toString() === currentUserId;
          return (
            <div key={message.id} style={{ display: 'flex', justifyContent: isSender ? 'flex-end' : 'flex-start', marginBottom: 12 }}>
              <div style={{ maxWidth: '78%', padding: 14, borderRadius: 24, background: isSender ? 'linear-gradient(135deg, #f4a0a0, #c97a8a)' : '#fff', color: isSender ? '#fff' : '#2b2130' }}>
                <p style={{ margin: 0 }}>{message.text}</p>
                <p style={{ margin: '8px 0 0', fontSize: 12, opacity: 0.75 }}>{new Date(message.sent_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <input value={text} onChange={(e) => setText(e.target.value)} className="input-pill" placeholder="Type a message" />
        <button type="button" className="fab" style={{ minWidth: 52, minHeight: 52 }} onClick={handleSend}>✈️</button>
      </div>
    </div>
  );
}
