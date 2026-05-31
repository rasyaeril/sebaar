import { useNavigate } from 'react-router-dom';

const languages = [
  { code: 'en', label: 'English' },
  { code: 'id', label: 'Indonesia' },
  { code: 'jp', label: '右手' },
];

export default function LanguageSelectPage() {
  const navigate = useNavigate();

  const handleSelect = (code) => {
    localStorage.setItem('sebar_language', code);
    navigate('/login');
  };

  return (
    <div className="frosted-card" style={{ padding: '28px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
        <strong style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, color: '#9b5c6d' }}>sebar 🌸</strong>
      </div>
      <h1 className="page-title" style={{ marginBottom: 6 }}>Select Language</h1>
      <p className="page-subtitle">Pilih bahasa yang nyaman untuk perjalananmu.</p>
      {languages.map((lang) => (
        <button
          key={lang.code}
          type="button"
          className="secondary-button"
          style={{ width: '100%', marginBottom: 12, textAlign: 'left' }}
          onClick={() => handleSelect(lang.code)}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
