import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  FaGlobe,
  FaRocket,
  FaInfoCircle,
  FaLayerGroup,
  FaFolderOpen,
  FaPhoneAlt,
  FaBars,
  FaEnvelopeOpenText,
  FaShieldAlt,
  FaSave,
  FaExternalLinkAlt,
  FaSignOutAlt,
  FaPlus,
  FaTrash,
  FaArrowUp,
  FaArrowDown,
  FaCopy,
  FaCheckCircle,
  FaDatabase,
  FaTags,
} from 'react-icons/fa';
import { usePortfolio } from '../context/PortfolioContext';
import { mergeWithDefaults, localizeSettings, isArabicField } from '../defaultPortfolioData';
import { SKILL_ICONS, SOCIAL_ICONS, renderSkillIcon, renderSocialIcon } from '../utils/icons';
import { formatBytes } from '../utils/media';
import MediaUploader from './MediaUploader';
import ProjectsAdminTab from './ProjectsAdminTab';
import OffersAdminTab from './OffersAdminTab';
import './AdminStyles.css';

const TOKEN_KEY = 'cosmos4tec_admin_token';

export default function AdminDashboard() {
  const { settings: publicSettings, refreshPortfolio } = usePortfolio();

  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [adminUser, setAdminUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Login form
  const [loginUsername, setLoginUsername] = useState('admin');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Dashboard state
  const [activeTab, setActiveTab] = useState('site');
  const [dbConnected, setDbConnected] = useState(null);
  const [fullDraft, setFullDraft] = useState(() => mergeWithDefaults(publicSettings));
  // The forms show one language at a time; shared fields are the same in both.
  const [editLang, setEditLang] = useState('ar');
  const draftSettings = localizeSettings(fullDraft, editLang);
  const [savingSettings, setSavingSettings] = useState(false);
  const [adminProjects, setAdminProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [mediaFiles, setMediaFiles] = useState([]);
  const [toast, setToast] = useState(null);

  // Security password change state
  const [secForm, setSecForm] = useState({ currentPassword: '', newUsername: '', newPassword: '' });
  const [savingSec, setSavingSec] = useState(false);

  const showToast = useCallback((type, text) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 3800);
  }, []);

  useEffect(() => {
    document.title = 'cosmos4tec | لوحة التحكم Admin';
  }, []);

  const loadAdminData = useCallback(
    async (activeToken) => {
      try {
        const [healthRes, portfolioRes, projRes, msgRes, mediaRes] = await Promise.all([
          fetch('/api/health'),
          fetch('/api/portfolio', { cache: 'no-store' }),
          fetch('/api/admin/projects', { headers: { Authorization: `Bearer ${activeToken}` } }),
          fetch('/api/admin/messages', { headers: { Authorization: `Bearer ${activeToken}` } }),
          fetch('/api/admin/media', { headers: { Authorization: `Bearer ${activeToken}` } }),
        ]);

        setDbConnected(healthRes.ok);

        if (portfolioRes.ok) {
          const pData = await portfolioRes.json();
          if (pData.settings) {
            setFullDraft(mergeWithDefaults(pData.settings));
          }
        }
        if (projRes.ok) {
          const prData = await projRes.json();
          setAdminProjects(prData.projects || []);
        }
        if (msgRes.ok) {
          const mData = await msgRes.json();
          setMessages(mData.messages || []);
        }
        if (mediaRes.ok) {
          const medData = await mediaRes.json();
          setMediaFiles(medData.files || []);
        }
      } catch (err) {
        console.error('Failed loading admin data:', err);
      }
    },
    []
  );

  // Verify existing token on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!token) {
        setCheckingAuth(false);
        return;
      }
      try {
        const res = await fetch('/api/admin/me', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) {
          localStorage.removeItem(TOKEN_KEY);
          if (mounted) {
            setToken('');
            setAdminUser(null);
          }
        } else {
          const data = await res.json();
          if (mounted) {
            setAdminUser(data.username);
            setSecForm((prev) => ({ ...prev, newUsername: data.username }));
            await loadAdminData(token);
          }
        }
      } catch {
        // network error
      } finally {
        if (mounted) setCheckingAuth(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [token, loadAdminData]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: loginUsername, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'فشل تسجيل الدخول');
      }
      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setAdminUser(data.username);
      setSecForm({ currentPassword: '', newUsername: data.username, newPassword: '' });
      setLoginPassword('');
      await loadAdminData(data.token);
    } catch (err) {
      setLoginError(err.message);
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken('');
    setAdminUser(null);
  };

  const handleSaveSettings = async () => {
    setSavingSettings(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(fullDraft),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'فشل حفظ الإعدادات');
      setFullDraft(mergeWithDefaults(data.settings));
      await refreshPortfolio();
      showToast('success', 'تم حفظ التعديلات وتحديث الموقع الأساسي بنجاح!');
    } catch (err) {
      showToast('error', err.message || 'فشل الحفظ');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleUpdateCredentials = async (e) => {
    e.preventDefault();
    setSavingSec(true);
    try {
      const res = await fetch('/api/admin/credentials', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(secForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'فشل تحديث بيانات الحساب');
      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setAdminUser(data.username);
      setSecForm({ currentPassword: '', newUsername: data.username, newPassword: '' });
      showToast('success', 'تم تحديث بيانات حساب الأدمن بنجاح!');
    } catch (err) {
      showToast('error', err.message);
    } finally {
      setSavingSec(false);
    }
  };

  const handleToggleMessageRead = async (msg) => {
    try {
      await fetch(`/api/admin/messages/${msg.id}/read`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ is_read: !msg.is_read }),
      });
      setMessages(messages.map((m) => (m.id === msg.id ? { ...m, is_read: !m.is_read } : m)));
    } catch {
      showToast('error', 'تعذر تحديث حالة الرسالة');
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('هل تريد حذف هذه الرسالة؟')) return;
    try {
      await fetch(`/api/admin/messages/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessages(messages.filter((m) => m.id !== id));
      showToast('success', 'تم حذف الرسالة');
    } catch {
      showToast('error', 'فشل حذف الرسالة');
    }
  };

  const handleDeleteMedia = async (id) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا الملف نهائياً من قاعدة البيانات؟')) return;
    try {
      await fetch(`/api/admin/media/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      setMediaFiles(mediaFiles.filter((f) => f.id !== id));
      showToast('success', 'تم حذف الملف');
    } catch {
      showToast('error', 'فشل حذف الملف');
    }
  };

  if (checkingAuth) {
    return (
      <div className="admin-wrapper admin-login-page">
        <div style={{ textAlign: 'center', color: '#00f0ff', fontSize: '1.1rem' }}>جاري التحقق من الجلسة...</div>
      </div>
    );
  }

  if (!adminUser) {
    return (
      <div className="admin-wrapper admin-login-page">
        <div className="admin-login-card">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h1 style={{ fontSize: '2rem', fontFamily: 'Space Grotesk, Cairo, sans-serif' }}>
              cosmos<span className="text-gradient">4tec</span>
            </h1>
            <p style={{ color: '#94a3b8', marginTop: '0.4rem', fontSize: '0.95rem' }}>
              لوحة التحكم الشاملة بالموقع والمشاريع
            </p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="admin-field">
              <label>اسم المستخدم</label>
              <input
                type="text"
                className="admin-input"
                style={{ direction: 'ltr' }}
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                required
              />
            </div>

            <div className="admin-field">
              <label>كلمة المرور</label>
              <input
                type="password"
                className="admin-input"
                style={{ direction: 'ltr' }}
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            {loginError && (
              <div
                style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '10px',
                  background: 'rgba(239, 68, 68, 0.16)',
                  border: '1px solid rgba(239, 68, 68, 0.4)',
                  color: '#fca5a5',
                  fontSize: '0.9rem',
                  marginBottom: '1rem',
                }}
              >
                {loginError}
              </div>
            )}

            <button type="submit" className="admin-btn admin-btn-primary" style={{ width: '100%', padding: '0.85rem' }} disabled={loginLoading}>
              {loginLoading ? 'جاري تسجيل الدخول...' : 'دخول إلى لوحة التحكم'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <Link to="/" style={{ color: '#94a3b8', fontSize: '0.9rem' }}>
              ← العودة إلى الصفحة الأساسية
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const unreadCount = messages.filter((m) => !m.is_read).length;

  const tabs = [
    { id: 'site', label: 'هوية الموقع والإعدادات', icon: <FaGlobe /> },
    { id: 'hero', label: 'القسم الرئيسي (Hero)', icon: <FaRocket /> },
    { id: 'about', label: 'قسم من نحن (About)', icon: <FaInfoCircle /> },
    { id: 'skills', label: 'المهارات والخدمات', icon: <FaLayerGroup /> },
    { id: 'projects', label: `المشاريع (${adminProjects.length})`, icon: <FaFolderOpen /> },
    { id: 'offers', label: 'الباقات وآراء العملاء', icon: <FaTags /> },
    { id: 'contact', label: 'الهاتف والتواصل', icon: <FaPhoneAlt /> },
    { id: 'navbar', label: 'شريط التنقل العلوي', icon: <FaBars /> },
    {
      id: 'messages',
      label: unreadCount > 0 ? `الرسائل الواردة (${unreadCount})` : 'الرسائل الواردة',
      icon: <FaEnvelopeOpenText />,
    },
    { id: 'security', label: 'الأمان والوسائط', icon: <FaShieldAlt /> },
  ];

  const updateSection = (sectionKey, patch) => {
    const shared = {};
    const arabic = {};
    for (const [key, value] of Object.entries(patch)) {
      const target = editLang === 'ar' && isArabicField(sectionKey, key) ? arabic : shared;
      target[key] = value;
    }
    setFullDraft((prev) => ({
      ...prev,
      [sectionKey]: { ...prev[sectionKey], ...shared },
      ar: { ...prev.ar, [sectionKey]: { ...prev.ar[sectionKey], ...arabic } },
    }));
  };

  return (
    <div className="admin-wrapper">
      <div className="admin-layout">
        {/* Sidebar */}
        <aside className="admin-sidebar">
          <div className="admin-brand">
            <div style={{ fontSize: '1.45rem', fontWeight: 800, fontFamily: 'Space Grotesk, Cairo, sans-serif' }}>
              {draftSettings.site.brandPrimary}
              <span className="text-gradient">{draftSettings.site.brandHighlight}</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.2rem' }}>لوحة إدارة المحتوى</div>
          </div>

          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`admin-tab-btn ${activeTab === t.id ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(t.id);
                if (t.id === 'security' || t.id === 'messages') {
                  loadAdminData(token);
                }
              }}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}

          <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <Link to="/" target="_blank" className="admin-btn" style={{ width: '100%' }}>
              <FaExternalLinkAlt size={12} /> معاينة الموقع
            </Link>
            <button type="button" className="admin-btn admin-btn-danger" style={{ width: '100%' }} onClick={handleLogout}>
              <FaSignOutAlt /> تسجيل الخروج
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="admin-main">
          {/* Topbar */}
          <div className="admin-topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.85rem',
                  padding: '5px 12px',
                  borderRadius: '20px',
                  background: dbConnected ? 'rgba(16, 185, 129, 0.14)' : 'rgba(245, 158, 11, 0.14)',
                  border: `1px solid ${dbConnected ? 'rgba(16, 185, 129, 0.35)' : 'rgba(245, 158, 11, 0.35)'}`,
                  color: dbConnected ? '#34d399' : '#fbbf24',
                }}
              >
                <FaDatabase size={12} />
                {dbConnected ? 'متصل بقاعدة البيانات PostgreSQL (cosmos4tec)' : 'جاري الاتصال بقاعدة البيانات...'}
              </span>
              <span style={{ color: '#94a3b8', fontSize: '0.88rem' }}>مرحباً، {adminUser}</span>
            </div>

            {['site', 'hero', 'about', 'skills', 'projects', 'offers', 'contact', 'navbar'].includes(activeTab) && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <span style={{ color: '#94a3b8', fontSize: '0.88rem' }}>لغة النصوص:</span>
              {[['ar', 'العربية'], ['en', 'English']].map(([code, label]) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={editLang === code}
                  className={`admin-btn ${editLang === code ? 'admin-btn-primary' : ''}`}
                  onClick={() => setEditLang(code)}
                >
                  {label}
                </button>
              ))}
              <button type="button" className="admin-btn admin-btn-primary" disabled={savingSettings} onClick={handleSaveSettings}>
                <FaSave /> {savingSettings ? 'جاري حفظ التغييرات...' : 'حفظ جميع التغييرات'}
              </button>
              </div>
            )}
          </div>

          {/* TAB 1: SITE & BRANDING */}
          {activeTab === 'site' && (
            <div className="admin-card">
              <div className="admin-card-title">🌐 هوية الموقع والإعدادات العامة</div>
              <p className="admin-card-desc">تحكم باسم الموقع، عنوان المتصفح، الشعار، حقوق الفوتر، والألوان</p>

              <div className="admin-field">
                <label>عنوان الصفحة في تبويب المتصفح (Browser Tab Title)</label>
                <input
                  className="admin-input"
                  value={draftSettings.site.pageTitle}
                  onChange={(e) => updateSection('site', { pageTitle: e.target.value })}
                  placeholder="cosmos4tec"
                />
              </div>

              <div className="admin-grid-2">
                <div className="admin-field">
                  <label>الجزء الأول من اسم الموقع (أبيض)</label>
                  <input
                    className="admin-input"
                    value={draftSettings.site.brandPrimary}
                    onChange={(e) => updateSection('site', { brandPrimary: e.target.value })}
                    placeholder="cosmos"
                  />
                </div>

                <div className="admin-field">
                  <label>الجزء الثاني الملون من اسم الموقع (Gradient)</label>
                  <input
                    className="admin-input"
                    value={draftSettings.site.brandHighlight}
                    onChange={(e) => updateSection('site', { brandHighlight: e.target.value })}
                    placeholder="4tec"
                  />
                </div>
              </div>

              <div
                style={{
                  padding: '0.85rem 1.2rem',
                  borderRadius: '10px',
                  background: 'rgba(0,0,0,0.4)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  marginBottom: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                }}
              >
                <span style={{ color: '#94a3b8', fontSize: '0.88rem' }}>معاينة اسم الموقع:</span>
                <span style={{ fontSize: '1.45rem', fontWeight: 800, fontFamily: 'Space Grotesk, Cairo, sans-serif' }}>
                  {draftSettings.site.brandPrimary}
                  <span className="text-gradient">{draftSettings.site.brandHighlight}</span>
                </span>
              </div>

              <MediaUploader
                label="شعار الموقع (Logo اختياري بجانب الاسم)"
                value={draftSettings.site.logoUrl}
                onChange={(url) => updateSection('site', { logoUrl: url })}
                token={token}
                accept="image/*"
                type="image"
                onNotify={showToast}
              />

              <div className="admin-grid-2">
                <div className="admin-field">
                  <label>نص حقوق النشر أسفل الموقع (Footer)</label>
                  <input
                    className="admin-input"
                    value={draftSettings.site.footerText}
                    onChange={(e) => updateSection('site', { footerText: e.target.value })}
                  />
                </div>

                <div className="admin-field">
                  <label>لغة الموقع للزائر الجديد</label>
                  <select
                    className="admin-select"
                    value={draftSettings.site.defaultLanguage}
                    onChange={(e) => updateSection('site', { defaultLanguage: e.target.value })}
                  >
                    <option value="ar">العربية</option>
                    <option value="en">English</option>
                  </select>
                </div>
              </div>

              <div className="admin-grid-2">
                <div className="admin-field">
                  <label>اللون الأساسي المتوهج (Accent Primary)</label>
                  <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                    <input
                      type="color"
                      value={draftSettings.site.accentPrimary || '#00f0ff'}
                      onChange={(e) => updateSection('site', { accentPrimary: e.target.value })}
                      style={{ width: '50px', height: '42px', border: 'none', borderRadius: '8px', cursor: 'pointer', background: 'none' }}
                    />
                    <input
                      className="admin-input"
                      style={{ direction: 'ltr' }}
                      value={draftSettings.site.accentPrimary || '#00f0ff'}
                      onChange={(e) => updateSection('site', { accentPrimary: e.target.value })}
                    />
                  </div>
                </div>

                <div className="admin-field">
                  <label>اللون الثانوي (Accent Secondary)</label>
                  <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                    <input
                      type="color"
                      value={draftSettings.site.accentSecondary || '#7000ff'}
                      onChange={(e) => updateSection('site', { accentSecondary: e.target.value })}
                      style={{ width: '50px', height: '42px', border: 'none', borderRadius: '8px', cursor: 'pointer', background: 'none' }}
                    />
                    <input
                      className="admin-input"
                      style={{ direction: 'ltr' }}
                      value={draftSettings.site.accentSecondary || '#7000ff'}
                      onChange={(e) => updateSection('site', { accentSecondary: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              <div className="admin-field">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={draftSettings.site.show3DBackground !== false}
                    onChange={(e) => updateSection('site', { show3DBackground: e.target.checked })}
                    style={{ width: '18px', height: '18px' }}
                  />
                  تفعيل الخلفية التفاعلية ثلاثية الأبعاد (3D Dragons & Stars)
                </label>
              </div>

              <button type="button" className="admin-btn admin-btn-primary" disabled={savingSettings} onClick={handleSaveSettings}>
                <FaSave /> {savingSettings ? 'جاري الحفظ...' : 'حفظ إعدادات الهوية'}
              </button>
            </div>
          )}

          {/* TAB 2: HERO */}
          {activeTab === 'hero' && (
            <div className="admin-card">
              <div className="admin-card-title">🚀 القسم الترحيبي الرئيسي (Hero Section)</div>
              <p className="admin-card-desc">عدّل النصوص الترحيبية، اسم المشروع، التخصصات، الصورة البارزة، والأزرار</p>

              <div className="admin-field">
                <label>الشارة العلوية الصغيرة (Badge)</label>
                <input
                  className="admin-input"
                  value={draftSettings.hero.badge}
                  onChange={(e) => updateSection('hero', { badge: e.target.value })}
                  placeholder="WELCOME TO COSMOS4TEC"
                />
              </div>

              <div className="admin-grid-2">
                <div className="admin-field">
                  <label>العبارة فوق الاسم (يمكن تركها فارغة)</label>
                  <input
                    className="admin-input"
                    value={draftSettings.hero.greeting}
                    onChange={(e) => updateSection('hero', { greeting: e.target.value })}
                    placeholder="Welcome to"
                  />
                </div>

                <div className="admin-field">
                  <label>الاسم الرئيسي البارز (يتلون بالتدرج)</label>
                  <input
                    className="admin-input"
                    value={draftSettings.hero.name}
                    onChange={(e) => updateSection('hero', { name: e.target.value })}
                    placeholder="cosmos4tec"
                  />
                </div>
              </div>

              <div className="admin-field">
                <label>الشريط التعريفي / التخصصات (Subtitle)</label>
                <input
                  className="admin-input"
                  value={draftSettings.hero.subtitle}
                  onChange={(e) => updateSection('hero', { subtitle: e.target.value })}
                />
              </div>

              <div className="admin-field">
                <label>الوصف التفصيلي تحت العنوان</label>
                <textarea
                  className="admin-textarea"
                  rows="4"
                  value={draftSettings.hero.description}
                  onChange={(e) => updateSection('hero', { description: e.target.value })}
                />
              </div>

              <MediaUploader
                label="الصورة الدائرية المضيئة في القسم الرئيسي (رفع صورة جديدة أو رابط)"
                value={draftSettings.hero.profileImage}
                onChange={(url) => updateSection('hero', { profileImage: url })}
                token={token}
                accept="image/*"
                type="image"
                onNotify={showToast}
              />

              <div className="admin-grid-2">
                <div className="admin-field">
                  <label>نص الزر الأول</label>
                  <input
                    className="admin-input"
                    value={draftSettings.hero.primaryBtnText}
                    onChange={(e) => updateSection('hero', { primaryBtnText: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>رابط الزر الأول</label>
                  <input
                    className="admin-input"
                    style={{ direction: 'ltr' }}
                    value={draftSettings.hero.primaryBtnLink}
                    onChange={(e) => updateSection('hero', { primaryBtnLink: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-grid-2">
                <div className="admin-field">
                  <label>نص الزر الثاني</label>
                  <input
                    className="admin-input"
                    value={draftSettings.hero.secondaryBtnText}
                    onChange={(e) => updateSection('hero', { secondaryBtnText: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>رابط الزر الثاني</label>
                  <input
                    className="admin-input"
                    style={{ direction: 'ltr' }}
                    value={draftSettings.hero.secondaryBtnLink}
                    onChange={(e) => updateSection('hero', { secondaryBtnLink: e.target.value })}
                  />
                </div>
              </div>

              <button type="button" className="admin-btn admin-btn-primary" disabled={savingSettings} onClick={handleSaveSettings}>
                <FaSave /> {savingSettings ? 'جاري الحفظ...' : 'حفظ تعديلات القسم الرئيسي'}
              </button>
            </div>
          )}

          {/* TAB 3: ABOUT */}
          {activeTab === 'about' && (
            <div className="admin-card">
              <div className="admin-card-title">📖 قسم من نحن (About Section)</div>
              <p className="admin-card-desc">تحكم بعنوان القسم وجميع الفقرات التعريفية الخاصة بـ cosmos4tec</p>

              <div className="admin-grid-2">
                <div className="admin-field">
                  <label>الكلمة الأولى من العنوان</label>
                  <input
                    className="admin-input"
                    value={draftSettings.about.title}
                    onChange={(e) => updateSection('about', { title: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>الكلمة الملونة (Highlight)</label>
                  <input
                    className="admin-input"
                    value={draftSettings.about.highlight}
                    onChange={(e) => updateSection('about', { highlight: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-field">
                <label>العنوان الفرعي</label>
                <input
                  className="admin-input"
                  value={draftSettings.about.subtitle}
                  onChange={(e) => updateSection('about', { subtitle: e.target.value })}
                />
              </div>

              <div style={{ marginTop: '1.25rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ fontWeight: 700 }}>الفقرات النصية ({draftSettings.about.paragraphs.length})</label>
                <button
                  type="button"
                  className="admin-btn"
                  onClick={() =>
                    updateSection('about', {
                      paragraphs: [...draftSettings.about.paragraphs, 'فقرة تعريفية جديدة...'],
                    })
                  }
                >
                  <FaPlus /> إضافة فقرة
                </button>
              </div>

              {draftSettings.about.paragraphs.map((para, idx) => (
                <div key={idx} className="admin-field" style={{ background: 'rgba(0,0,0,0.28)', padding: '1rem', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                    <label>الفقرة #{idx + 1}</label>
                    <button
                      type="button"
                      className="admin-btn admin-btn-danger"
                      style={{ padding: '0.35rem 0.65rem' }}
                      onClick={() =>
                        updateSection('about', {
                          paragraphs: draftSettings.about.paragraphs.filter((_, i) => i !== idx),
                        })
                      }
                    >
                      <FaTrash size={12} /> حذف
                    </button>
                  </div>
                  <textarea
                    className="admin-textarea"
                    rows="4"
                    value={para}
                    onChange={(e) => {
                      const updated = [...draftSettings.about.paragraphs];
                      updated[idx] = e.target.value;
                      updateSection('about', { paragraphs: updated });
                    }}
                  />
                </div>
              ))}

              <button type="button" className="admin-btn admin-btn-primary" disabled={savingSettings} onClick={handleSaveSettings}>
                <FaSave /> {savingSettings ? 'جاري الحفظ...' : 'حفظ قسم من نحن'}
              </button>
            </div>
          )}

          {/* TAB 4: SKILLS */}
          {activeTab === 'skills' && (
            <div className="admin-card">
              <div className="admin-card-title">⚡ المهارات والخدمات (Skills & Services)</div>
              <p className="admin-card-desc">عدّل أو أضف بطاقات التخصصات والخدمات التي تقدمها</p>

              <div className="admin-grid-2">
                <div className="admin-field">
                  <label>الكلمة الأولى من العنوان</label>
                  <input
                    className="admin-input"
                    value={draftSettings.skills.title}
                    onChange={(e) => updateSection('skills', { title: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>الكلمة الملونة (Highlight)</label>
                  <input
                    className="admin-input"
                    value={draftSettings.skills.highlight}
                    onChange={(e) => updateSection('skills', { highlight: e.target.value })}
                  />
                </div>
              </div>

              <div className="admin-field">
                <label>العنوان الفرعي للقسم</label>
                <input
                  className="admin-input"
                  value={draftSettings.skills.subtitle}
                  onChange={(e) => updateSection('skills', { subtitle: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '1.5rem 0 1rem' }}>
                <label style={{ fontWeight: 700 }}>بطاقات المهارات ({draftSettings.skills.items.length})</label>
                <button
                  type="button"
                  className="admin-btn admin-btn-primary"
                  onClick={() =>
                    updateSection('skills', {
                      items: [
                        ...draftSettings.skills.items,
                        { id: `sk_${Date.now()}`, title: 'خدمة جديدة', icon: 'code', desc: 'وصف مختصر للخدمة أو المهارة' },
                      ],
                    })
                  }
                >
                  <FaPlus /> إضافة مهارة / خدمة
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                {draftSettings.skills.items.map((item, idx) => (
                  <div
                    key={item.id || idx}
                    style={{
                      padding: '1.15rem',
                      borderRadius: '12px',
                      background: 'rgba(0,0,0,0.35)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: '#00f0ff' }}>
                        {renderSkillIcon(item.icon, 24)}
                        <strong style={{ color: '#fff' }}>{item.title || `مهارة #${idx + 1}`}</strong>
                      </div>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button
                          type="button"
                          className="admin-btn"
                          style={{ padding: '0.4rem 0.6rem' }}
                          disabled={idx === 0}
                          onClick={() => {
                            const arr = [...draftSettings.skills.items];
                            [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                            updateSection('skills', { items: arr });
                          }}
                        >
                          <FaArrowUp size={12} />
                        </button>
                        <button
                          type="button"
                          className="admin-btn"
                          style={{ padding: '0.4rem 0.6rem' }}
                          disabled={idx === draftSettings.skills.items.length - 1}
                          onClick={() => {
                            const arr = [...draftSettings.skills.items];
                            [arr[idx + 1], arr[idx]] = [arr[idx], arr[idx + 1]];
                            updateSection('skills', { items: arr });
                          }}
                        >
                          <FaArrowDown size={12} />
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn-danger"
                          style={{ padding: '0.4rem 0.65rem' }}
                          onClick={() =>
                            updateSection('skills', {
                              items: draftSettings.skills.items.filter((_, i) => i !== idx),
                            })
                          }
                        >
                          <FaTrash size={12} />
                        </button>
                      </div>
                    </div>

                    <div className="admin-grid-2">
                      <div className="admin-field" style={{ marginBottom: '0.6rem' }}>
                        <label>عنوان المهارة</label>
                        <input
                          className="admin-input"
                          value={item.title}
                          onChange={(e) => {
                            const arr = [...draftSettings.skills.items];
                            arr[idx] = { ...arr[idx], title: e.target.value };
                            updateSection('skills', { items: arr });
                          }}
                        />
                      </div>

                      <div className="admin-field" style={{ marginBottom: '0.6rem' }}>
                        <label>الأيقونة</label>
                        <select
                          className="admin-select"
                          value={item.icon || 'code'}
                          onChange={(e) => {
                            const arr = [...draftSettings.skills.items];
                            arr[idx] = { ...arr[idx], icon: e.target.value };
                            updateSection('skills', { items: arr });
                          }}
                        >
                          {Object.entries(SKILL_ICONS).map(([key, info]) => (
                            <option key={key} value={key}>
                              {info.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="admin-field" style={{ marginBottom: 0 }}>
                      <label>الوصف</label>
                      <input
                        className="admin-input"
                        value={item.desc}
                        onChange={(e) => {
                          const arr = [...draftSettings.skills.items];
                          arr[idx] = { ...arr[idx], desc: e.target.value };
                          updateSection('skills', { items: arr });
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button type="button" className="admin-btn admin-btn-primary" disabled={savingSettings} onClick={handleSaveSettings}>
                <FaSave /> {savingSettings ? 'جاري الحفظ...' : 'حفظ المهارات والخدمات'}
              </button>
            </div>
          )}

          {/* TAB 5: PROJECTS */}
          {activeTab === 'projects' && (
            <ProjectsAdminTab
              projectsSection={draftSettings.projectsSection}
              onChangeProjectsSection={(nextSec) => updateSection('projectsSection', nextSec)}
              onSaveSettings={handleSaveSettings}
              savingSettings={savingSettings}
              adminProjects={adminProjects}
              setAdminProjects={setAdminProjects}
              token={token}
              onNotify={showToast}
              onRefreshPublic={refreshPortfolio}
            />
          )}

          {activeTab === 'offers' && (
            <OffersAdminTab
              packages={draftSettings.packages}
              testimonials={draftSettings.testimonials}
              onChange={updateSection}
              onSave={handleSaveSettings}
              saving={savingSettings}
            />
          )}

          {/* TAB 6: CONTACT & PHONE */}
          {activeTab === 'contact' && (
            <div>
              <div className="admin-card">
                <div className="admin-card-title">📞 رقم الهاتف، البريد الإلكتروني، وبيانات التواصل</div>
                <p className="admin-card-desc">تحكم برقم الواتساب/الهاتف، الإيميل، الموقع، وكافة نصوص قسم التواصل</p>

                <div className="admin-grid-2">
                  <div className="admin-field">
                    <label>تسمية حقل الهاتف (مثال: WhatsApp أو الهاتف)</label>
                    <input
                      className="admin-input"
                      value={draftSettings.contact.phoneLabel}
                      onChange={(e) => updateSection('contact', { phoneLabel: e.target.value })}
                    />
                  </div>
                  <div className="admin-field">
                    <label>رقم الهاتف / واتساب (مع رمز الدولة)</label>
                    <input
                      className="admin-input"
                      style={{ direction: 'ltr' }}
                      value={draftSettings.contact.phone}
                      onChange={(e) => updateSection('contact', { phone: e.target.value })}
                      placeholder="+9647512488197"
                    />
                  </div>
                </div>

                <div className="admin-grid-2">
                  <div className="admin-field">
                    <label>تسمية البريد الإلكتروني</label>
                    <input
                      className="admin-input"
                      value={draftSettings.contact.emailLabel}
                      onChange={(e) => updateSection('contact', { emailLabel: e.target.value })}
                    />
                  </div>
                  <div className="admin-field">
                    <label>البريد الإلكتروني</label>
                    <input
                      className="admin-input"
                      style={{ direction: 'ltr' }}
                      value={draftSettings.contact.email}
                      onChange={(e) => updateSection('contact', { email: e.target.value })}
                      placeholder="contact@cosmos4tec.com"
                    />
                  </div>
                </div>

                <div className="admin-field">
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={Boolean(draftSettings.contact.showEmail)}
                      onChange={(e) => updateSection('contact', { showEmail: e.target.checked })}
                      style={{ width: '18px', height: '18px' }}
                    />
                    إظهار البريد الإلكتروني في الموقع (فعّله بعد أن ترسل إيميل لنفسك وتتأكد أنه وصل)
                  </label>
                </div>

                <div className="admin-grid-2">
                  <div className="admin-field">
                    <label>تسمية الموقع الجغرافي (اختياري)</label>
                    <input
                      className="admin-input"
                      value={draftSettings.contact.locationLabel || ''}
                      onChange={(e) => updateSection('contact', { locationLabel: e.target.value })}
                    />
                  </div>
                  <div className="admin-field">
                    <label>العنوان / المدينة (اتركه فارغاً لإخفائه)</label>
                    <input
                      className="admin-input"
                      value={draftSettings.contact.location || ''}
                      onChange={(e) => updateSection('contact', { location: e.target.value })}
                      placeholder="مثال: أربيل، العراق"
                    />
                  </div>
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.08)', margin: '1.5rem 0' }} />

                <div className="admin-grid-2">
                  <div className="admin-field">
                    <label>عنوان القسم (الكلمة الأولى)</label>
                    <input
                      className="admin-input"
                      value={draftSettings.contact.title}
                      onChange={(e) => updateSection('contact', { title: e.target.value })}
                    />
                  </div>
                  <div className="admin-field">
                    <label>الكلمة الملونة في العنوان</label>
                    <input
                      className="admin-input"
                      value={draftSettings.contact.highlight}
                      onChange={(e) => updateSection('contact', { highlight: e.target.value })}
                    />
                  </div>
                </div>

                <div className="admin-field">
                  <label>العنوان الفرعي أعلى القسم</label>
                  <input
                    className="admin-input"
                    value={draftSettings.contact.subtitle}
                    onChange={(e) => updateSection('contact', { subtitle: e.target.value })}
                  />
                </div>

                <div className="admin-field">
                  <label>عنوان فقرة الترحيب الجانبية (مثل: Let's Connect)</label>
                  <input
                    className="admin-input"
                    value={draftSettings.contact.connectTitle}
                    onChange={(e) => updateSection('contact', { connectTitle: e.target.value })}
                  />
                </div>

                <div className="admin-field">
                  <label>نص فقرة التواصل الجانبية</label>
                  <textarea
                    className="admin-textarea"
                    rows="3"
                    value={draftSettings.contact.connectDescription}
                    onChange={(e) => updateSection('contact', { connectDescription: e.target.value })}
                  />
                </div>
              </div>

              {/* Social Links */}
              <div className="admin-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <div>
                    <div className="admin-card-title" style={{ marginBottom: '0.2rem' }}>روابط منصات التواصل الاجتماعي</div>
                    <p className="admin-card-desc" style={{ marginBottom: 0 }}>أضف أو عدّل روابط حساباتك على الشبكات الاجتماعية</p>
                  </div>
                  <button
                    type="button"
                    className="admin-btn admin-btn-primary"
                    onClick={() =>
                      updateSection('contact', {
                        socials: [
                          ...draftSettings.contact.socials,
                          { id: `soc_${Date.now()}`, platform: 'instagram', link: 'https://' },
                        ],
                      })
                    }
                  >
                    <FaPlus /> إضافة حساب
                  </button>
                </div>

                <div className="admin-field">
                  <label>عنوان قسم الحسابات (مثل: Social Profiles)</label>
                  <input
                    className="admin-input"
                    value={draftSettings.contact.socialsTitle || ''}
                    onChange={(e) => updateSection('contact', { socialsTitle: e.target.value })}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {draftSettings.contact.socials.map((soc, idx) => (
                    <div
                      key={soc.id || idx}
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.7rem',
                        alignItems: 'center',
                        padding: '0.85rem',
                        borderRadius: '10px',
                        background: 'rgba(0,0,0,0.35)',
                      }}
                    >
                      <span style={{ color: '#00f0ff', display: 'flex', alignItems: 'center' }}>
                        {renderSocialIcon(soc.platform, 22)}
                      </span>
                      <select
                        className="admin-select"
                        style={{ flex: '0 0 170px' }}
                        value={soc.platform || 'website'}
                        onChange={(e) => {
                          const arr = [...draftSettings.contact.socials];
                          arr[idx] = { ...arr[idx], platform: e.target.value };
                          updateSection('contact', { socials: arr });
                        }}
                      >
                        {Object.entries(SOCIAL_ICONS).map(([key, info]) => (
                          <option key={key} value={key}>
                            {info.label}
                          </option>
                        ))}
                      </select>

                      <input
                        className="admin-input"
                        style={{ flex: '1 1 220px', direction: 'ltr' }}
                        value={soc.link || ''}
                        onChange={(e) => {
                          const arr = [...draftSettings.contact.socials];
                          arr[idx] = { ...arr[idx], link: e.target.value };
                          updateSection('contact', { socials: arr });
                        }}
                        placeholder="https://..."
                      />

                      <button
                        type="button"
                        className="admin-btn admin-btn-danger"
                        onClick={() =>
                          updateSection('contact', {
                            socials: draftSettings.contact.socials.filter((_, i) => i !== idx),
                          })
                        }
                      >
                        <FaTrash />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Form Labels */}
              <div className="admin-card">
                <div className="admin-card-title">تخصيص نصوص نموذج المراسلة</div>
                <p className="admin-card-desc">تحكم بعناوين الحقول والنصوص التوضيحية وزر الإرسال</p>

                <div className="admin-grid-2">
                  <div className="admin-field">
                    <label>عنوان حقل الاسم</label>
                    <input
                      className="admin-input"
                      value={draftSettings.contact.formNameLabel || ''}
                      onChange={(e) => updateSection('contact', { formNameLabel: e.target.value })}
                    />
                  </div>
                  <div className="admin-field">
                    <label>النص التوضيحي للاسم (Placeholder)</label>
                    <input
                      className="admin-input"
                      value={draftSettings.contact.formNamePlaceholder || ''}
                      onChange={(e) => updateSection('contact', { formNamePlaceholder: e.target.value })}
                    />
                  </div>
                </div>

                <div className="admin-grid-2">
                  <div className="admin-field">
                    <label>عنوان حقل الإيميل</label>
                    <input
                      className="admin-input"
                      value={draftSettings.contact.formEmailLabel || ''}
                      onChange={(e) => updateSection('contact', { formEmailLabel: e.target.value })}
                    />
                  </div>
                  <div className="admin-field">
                    <label>النص التوضيحي للإيميل</label>
                    <input
                      className="admin-input"
                      value={draftSettings.contact.formEmailPlaceholder || ''}
                      onChange={(e) => updateSection('contact', { formEmailPlaceholder: e.target.value })}
                    />
                  </div>
                </div>

                <div className="admin-grid-2">
                  <div className="admin-field">
                    <label>عنوان حقل الموضوع</label>
                    <input
                      className="admin-input"
                      value={draftSettings.contact.formSubjectLabel || ''}
                      onChange={(e) => updateSection('contact', { formSubjectLabel: e.target.value })}
                    />
                  </div>
                  <div className="admin-field">
                    <label>النص التوضيحي للموضوع</label>
                    <input
                      className="admin-input"
                      value={draftSettings.contact.formSubjectPlaceholder || ''}
                      onChange={(e) => updateSection('contact', { formSubjectPlaceholder: e.target.value })}
                    />
                  </div>
                </div>

                <div className="admin-grid-2">
                  <div className="admin-field">
                    <label>عنوان حقل الرسالة</label>
                    <input
                      className="admin-input"
                      value={draftSettings.contact.formMessageLabel || ''}
                      onChange={(e) => updateSection('contact', { formMessageLabel: e.target.value })}
                    />
                  </div>
                  <div className="admin-field">
                    <label>النص التوضيحي للرسالة</label>
                    <input
                      className="admin-input"
                      value={draftSettings.contact.formMessagePlaceholder || ''}
                      onChange={(e) => updateSection('contact', { formMessagePlaceholder: e.target.value })}
                    />
                  </div>
                </div>

                <div className="admin-field">
                  <label>نص زر إرسال الرسالة</label>
                  <input
                    className="admin-input"
                    value={draftSettings.contact.formSubmitText || ''}
                    onChange={(e) => updateSection('contact', { formSubmitText: e.target.value })}
                  />
                </div>

                <button type="button" className="admin-btn admin-btn-primary" disabled={savingSettings} onClick={handleSaveSettings}>
                  <FaSave /> {savingSettings ? 'جاري الحفظ...' : 'حفظ بيانات التواصل'}
                </button>
              </div>
            </div>
          )}

          {/* TAB 7: NAVBAR */}
          {activeTab === 'navbar' && (
            <div className="admin-card">
              <div className="admin-card-title">🧭 شريط التنقل العلوي (Navbar Links)</div>
              <p className="admin-card-desc">غيّر أسماء عناصر القائمة العلوية (بالإنجليزي أو العربي حسب رغبتك)</p>

              <div className="admin-grid-2">
                <div className="admin-field">
                  <label>رابط الرئيسية (Home)</label>
                  <input
                    className="admin-input"
                    value={draftSettings.navbar.home}
                    onChange={(e) => updateSection('navbar', { home: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>رابط من نحن (About)</label>
                  <input
                    className="admin-input"
                    value={draftSettings.navbar.about}
                    onChange={(e) => updateSection('navbar', { about: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>رابط المهارات (Skills)</label>
                  <input
                    className="admin-input"
                    value={draftSettings.navbar.skills}
                    onChange={(e) => updateSection('navbar', { skills: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>رابط الباقات (Packages)</label>
                  <input
                    className="admin-input"
                    value={draftSettings.navbar.packages}
                    onChange={(e) => updateSection('navbar', { packages: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>رابط المشاريع (Projects)</label>
                  <input
                    className="admin-input"
                    value={draftSettings.navbar.projects}
                    onChange={(e) => updateSection('navbar', { projects: e.target.value })}
                  />
                </div>
                <div className="admin-field">
                  <label>رابط التواصل (Contact)</label>
                  <input
                    className="admin-input"
                    value={draftSettings.navbar.contact}
                    onChange={(e) => updateSection('navbar', { contact: e.target.value })}
                  />
                </div>
              </div>

              <button type="button" className="admin-btn admin-btn-primary" disabled={savingSettings} onClick={handleSaveSettings}>
                <FaSave /> {savingSettings ? 'جاري الحفظ...' : 'حفظ القائمة العلوية'}
              </button>
            </div>
          )}

          {/* TAB 8: MESSAGES INBOX */}
          {activeTab === 'messages' && (
            <div className="admin-card">
              <div className="admin-card-title">📬 الرسائل الواردة من زوار الموقع ({messages.length})</div>
              <p className="admin-card-desc">جميع الرسائل المرسلة عبر نموذج التواصل تُحفظ تلقائياً في قاعدة البيانات</p>

              {messages.length === 0 ? (
                <p style={{ color: '#94a3b8', textAlign: 'center', padding: '2rem 0' }}>لا توجد رسائل واردة حتى الآن.</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      style={{
                        padding: '1.25rem',
                        borderRadius: '12px',
                        background: m.is_read ? 'rgba(0,0,0,0.3)' : 'rgba(0, 240, 255, 0.06)',
                        border: m.is_read ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0, 240, 255, 0.35)',
                      }}
                    >
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.6rem' }}>
                        <div>
                          <strong style={{ fontSize: '1.05rem', color: '#fff' }}>{m.name}</strong>
                          <span style={{ color: '#00f0ff', marginRight: '0.75rem', fontSize: '0.9rem', direction: 'ltr', display: 'inline-block' }}>
                            {m.email}
                          </span>
                        </div>
                        <span style={{ color: '#94a3b8', fontSize: '0.82rem' }}>
                          {m.created_at ? new Date(m.created_at).toLocaleString('ar-IQ') : ''}
                        </span>
                      </div>

                      {m.subject && <div style={{ fontWeight: 600, color: '#e2e8f0', marginBottom: '0.4rem' }}>الموضوع: {m.subject}</div>}

                      <p style={{ color: '#cbd5e1', whiteSpace: 'pre-line', marginBottom: '1rem' }}>{m.message}</p>

                      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                        <a href={`mailto:${m.email}?subject=Re: ${encodeURIComponent(m.subject || 'cosmos4tec')}`} className="admin-btn admin-btn-primary" style={{ padding: '0.45rem 0.9rem', fontSize: '0.85rem' }}>
                          رد عبر البريد
                        </a>
                        <button
                          type="button"
                          className="admin-btn"
                          style={{ padding: '0.45rem 0.9rem', fontSize: '0.85rem' }}
                          onClick={() => handleToggleMessageRead(m)}
                        >
                          <FaCheckCircle /> {m.is_read ? 'تحديد كغير مقروء' : 'تحديد كمقروء'}
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn-danger"
                          style={{ padding: '0.45rem 0.8rem', fontSize: '0.85rem' }}
                          onClick={() => handleDeleteMessage(m.id)}
                        >
                          <FaTrash /> حذف
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 9: SECURITY & MEDIA LIBRARY */}
          {activeTab === 'security' && (
            <div>
              <div className="admin-card">
                <div className="admin-card-title">🔐 تغيير اسم المستخدم وكلمة مرور الأدمن</div>
                <p className="admin-card-desc">قم بتحديث بيانات دخول لوحة التحكم وحفظها مشفرة في قاعدة البيانات</p>

                <form onSubmit={handleUpdateCredentials}>
                  <div className="admin-field">
                    <label>كلمة المرور الحالية (مطلوبة للتأكيد) *</label>
                    <input
                      type="password"
                      className="admin-input"
                      style={{ direction: 'ltr' }}
                      required
                      value={secForm.currentPassword}
                      onChange={(e) => setSecForm({ ...secForm, currentPassword: e.target.value })}
                    />
                  </div>

                  <div className="admin-grid-2">
                    <div className="admin-field">
                      <label>اسم المستخدم الجديد</label>
                      <input
                        type="text"
                        className="admin-input"
                        style={{ direction: 'ltr' }}
                        value={secForm.newUsername}
                        onChange={(e) => setSecForm({ ...secForm, newUsername: e.target.value })}
                      />
                    </div>
                    <div className="admin-field">
                      <label>كلمة المرور الجديدة (اتركها فارغة إن لم ترد تغييرها)</label>
                      <input
                        type="password"
                        className="admin-input"
                        style={{ direction: 'ltr' }}
                        value={secForm.newPassword}
                        onChange={(e) => setSecForm({ ...secForm, newPassword: e.target.value })}
                        placeholder="كلمة مرور جديدة قوية"
                      />
                    </div>
                  </div>

                  <button type="submit" className="admin-btn admin-btn-primary" disabled={savingSec}>
                    <FaSave /> {savingSec ? 'جاري التحديث...' : 'حفظ بيانات الدخول الجديدة'}
                  </button>
                </form>
              </div>

              <div className="admin-card">
                <div className="admin-card-title">🗄️ مكتبة الوسائط المرفوعة في قاعدة البيانات ({mediaFiles.length})</div>
                <p className="admin-card-desc">جميع الصور والفيديوهات التي رفعتها من جهازك والمخزنة في قاعدة بيانات cosmos4tec</p>

                {mediaFiles.length === 0 ? (
                  <p style={{ color: '#94a3b8', textAlign: 'center', padding: '1.5rem 0' }}>لم يتم رفع ملفات بعد.</p>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '1rem' }}>
                    {mediaFiles.map((f) => (
                      <div
                        key={f.id}
                        style={{
                          background: 'rgba(0,0,0,0.4)',
                          border: '1px solid rgba(255,255,255,0.08)',
                          borderRadius: '12px',
                          padding: '0.75rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.5rem',
                        }}
                      >
                        {f.mimeType?.startsWith('video/') ? (
                          <video src={f.url} controls style={{ width: '100%', height: '130px', objectFit: 'cover', borderRadius: '8px', background: '#000' }} />
                        ) : (
                          <img src={f.url} alt={f.filename} style={{ width: '100%', height: '130px', objectFit: 'cover', borderRadius: '8px', background: '#000' }} />
                        )}
                        <div style={{ fontSize: '0.82rem', color: '#e2e8f0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', direction: 'ltr' }}>
                          {f.filename}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: '#94a3b8' }}>{formatBytes(f.totalSize)}</div>
                        <div style={{ display: 'flex', gap: '0.4rem', marginTop: 'auto' }}>
                          <button
                            type="button"
                            className="admin-btn"
                            style={{ flex: 1, padding: '0.4rem', fontSize: '0.8rem' }}
                            onClick={() => {
                              navigator.clipboard.writeText(f.url);
                              showToast('success', 'تم نسخ رابط الملف');
                            }}
                          >
                            <FaCopy /> نسخ الرابط
                          </button>
                          <button
                            type="button"
                            className="admin-btn admin-btn-danger"
                            style={{ padding: '0.4rem 0.65rem', fontSize: '0.8rem' }}
                            onClick={() => handleDeleteMedia(f.id)}
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {toast && <div className={`admin-toast ${toast.type}`}>{toast.text}</div>}
    </div>
  );
}

