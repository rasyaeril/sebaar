import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiGet } from '../lib/api';

export default function MessagesPage() {
  const navigate = useNavigate();
  const [conversations, setConversations] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('sebar_token');
    if (!token) {
      navigate('/login');
      return;
    }
    loadConversations();
  }, [navigate]);

  const loadConversations = async () => {
    const result = await apiGet('/messages/conversations');
    if (result.success) {
      setConversations(result.conversations);
    }
  };

  return (
    <div>
      <h1 className="page-title">Messages</h1>
      <p className="page-subtitle">Chat dengan teman traveler dan teman baru.</p>
      {conversations.length === 0 ? (
        <div className="frosted-card card-block" style={{ textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: 18 }}>💬 Belum ada percakapan</p>
          <p style={{ color: '#8f6470', marginTop: 10 }}>Ajak temanmu chat untuk memulai perjalanan seru.</p>
        </div>
      ) : (
        conversations.map((conversation) => (
          <button
            key={conversation.peer_id}
            type="button"
            className="list-card"
            style={{ width: '100%', textAlign: 'left', border: 'none', background: '#fff8fa' }}
            onClick={() => navigate(`/chat/${conversation.peer_id}`)}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#f4a0a0', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 700 }}>
                {conversation.peer_username?.slice(0, 2).toUpperCase()}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                  <strong>{conversation.peer_username}</strong>
                  <span style={{ color: '#9b6471', fontSize: 12 }}>{new Date(conversation.sent_at).toLocaleDateString('id-ID')}</span>
                </div>
                <p style={{ margin: '8px 0 0', color: '#8f6470', fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {conversation.text}
                </p>
              </div>
            </div>
          </button>
        ))
      )}
    </div>
  );
}
