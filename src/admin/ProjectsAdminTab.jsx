import React, { useState, useRef } from 'react';
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaArrowUp,
  FaArrowDown,
  FaEye,
  FaEyeSlash,
  FaCloudUploadAlt,
  FaImages,
  FaVideo,
  FaSave,
  FaTimes,
} from 'react-icons/fa';
import MediaUploader from './MediaUploader';
import { uploadMediaFile, parseVideoSource } from '../utils/media';
import { projectTranslations } from '../arabicContent';

const EMPTY_PROJECT = {
  title: '',
  description: '',
  title_ar: '',
  description_ar: '',
  client: '',
  client_ar: '',
  result: '',
  result_ar: '',
  image: '',
  gallery: [],
  video: '',
  videos: [],
  tags: [],
  demo: '',
  github: '',
  iframe: '',
  visible: true,
};

export default function ProjectsAdminTab({
  projectsSection,
  onChangeProjectsSection,
  onSaveSettings,
  savingSettings,
  adminProjects,
  setAdminProjects,
  token,
  onNotify,
  onRefreshPublic,
}) {
  const [editingProject, setEditingProject] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [savingProject, setSavingProject] = useState(false);
  const [tagInput, setTagInput] = useState('');

  // Gallery upload state
  const galleryFileRef = useRef(null);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [galleryProgress, setGalleryProgress] = useState('');
  const [galleryUrlInput, setGalleryUrlInput] = useState('');

  // Video upload state
  const videoFileRef = useRef(null);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoUrlInput, setVideoUrlInput] = useState('');
  const [videoTitleInput, setVideoTitleInput] = useState('');

  const startNewProject = () => {
    setEditingProject({ ...EMPTY_PROJECT, gallery: [], videos: [], tags: [] });
    setIsNew(true);
    setTagInput('');
  };

  const startEditProject = (proj) => {
    const existingVideos = Array.isArray(proj.videos) ? [...proj.videos] : [];
    if (proj.video && !existingVideos.some((v) => (typeof v === 'string' ? v : v.url) === proj.video)) {
      existingVideos.unshift({ url: proj.video, title: 'الفيديو الرئيسي' });
    }
    setEditingProject({
      ...proj,
      title_ar: proj.title_ar || projectTranslations[proj.title]?.title || '',
      description_ar: proj.description_ar || projectTranslations[proj.title]?.description || '',
      gallery: Array.isArray(proj.gallery) ? [...proj.gallery] : [],
      videos: existingVideos.map((v, idx) => (typeof v === 'string' ? { url: v, title: `فيديو ${idx + 1}` } : { ...v })),
      tags: Array.isArray(proj.tags) ? [...proj.tags] : [],
    });
    setIsNew(false);
    setTagInput('');
  };

  const addTag = () => {
    const parts = tagInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) return;
    const nextTags = [...editingProject.tags];
    for (const t of parts) {
      if (!nextTags.includes(t)) nextTags.push(t);
    }
    setEditingProject({ ...editingProject, tags: nextTags });
    setTagInput('');
  };

  const removeTag = (idx) => {
    setEditingProject({
      ...editingProject,
      tags: editingProject.tags.filter((_, i) => i !== idx),
    });
  };

  const handleGalleryFilesUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadingGallery(true);
    try {
      const addedUrls = [];
      for (let i = 0; i < files.length; i++) {
        setGalleryProgress(`(${i + 1}/${files.length}) 0%`);
        const uploaded = await uploadMediaFile(files[i], token, (pct) => {
          setGalleryProgress(`(${i + 1}/${files.length}) ${pct}%`);
        });
        addedUrls.push(uploaded.url);
      }
      setEditingProject((prev) => ({
        ...prev,
        image: prev.image || addedUrls[0] || '',
        gallery: [...prev.gallery, ...addedUrls],
      }));
      onNotify('success', `تم رفع ${addedUrls.length} صورة للمشروع بنجاح`);
    } catch (err) {
      onNotify('error', err.message || 'فشل رفع الصور');
    } finally {
      setUploadingGallery(false);
      setGalleryProgress('');
      if (galleryFileRef.current) galleryFileRef.current.value = '';
    }
  };

  const addGalleryUrl = () => {
    const trimmed = galleryUrlInput.trim();
    if (!trimmed) return;
    setEditingProject((prev) => ({
      ...prev,
      image: prev.image || trimmed,
      gallery: [...prev.gallery, trimmed],
    }));
    setGalleryUrlInput('');
  };

  const removeGalleryImage = (idx) => {
    setEditingProject((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((_, i) => i !== idx),
    }));
  };

  const handleVideoFilesUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadingVideo(true);
    setVideoProgress(0);
    try {
      const addedVideos = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const uploaded = await uploadMediaFile(file, token, (pct) => {
          setVideoProgress(pct);
        });
        const cleanTitle = videoTitleInput.trim() || file.name.replace(/\.[^.]+$/, '');
        addedVideos.push({ url: uploaded.url, title: cleanTitle });
      }
      setEditingProject((prev) => {
        const nextVideos = [...prev.videos, ...addedVideos];
        return {
          ...prev,
          video: nextVideos[0]?.url || '',
          videos: nextVideos,
        };
      });
      setVideoTitleInput('');
      onNotify('success', 'تم رفع الفيديو وحفظه في قاعدة البيانات بنجاح!');
    } catch (err) {
      onNotify('error', err.message || 'فشل رفع الفيديو');
    } finally {
      setUploadingVideo(false);
      setVideoProgress(0);
      if (videoFileRef.current) videoFileRef.current.value = '';
    }
  };

  const addVideoByUrl = () => {
    const trimmed = videoUrlInput.trim();
    if (!trimmed) return;
    const title = videoTitleInput.trim() || `فيديو ${editingProject.videos.length + 1}`;
    const nextVideos = [...editingProject.videos, { url: trimmed, title }];
    setEditingProject({
      ...editingProject,
      video: nextVideos[0]?.url || '',
      videos: nextVideos,
    });
    setVideoUrlInput('');
    setVideoTitleInput('');
  };

  const removeVideo = (idx) => {
    const nextVideos = editingProject.videos.filter((_, i) => i !== idx);
    setEditingProject({
      ...editingProject,
      video: nextVideos[0]?.url || '',
      videos: nextVideos,
    });
  };

  const handleSaveProject = async (e) => {
    e.preventDefault();
    if (!editingProject.title.trim()) {
      onNotify('error', 'يرجى كتابة عنوان المشروع');
      return;
    }

    // Ensure pending tag input is added if typed
    let finalTags = [...editingProject.tags];
    if (tagInput.trim()) {
      const extra = tagInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      for (const t of extra) {
        if (!finalTags.includes(t)) finalTags.push(t);
      }
    }

    const payload = {
      ...editingProject,
      tags: finalTags,
      video: editingProject.videos[0]?.url || editingProject.video || '',
    };

    setSavingProject(true);
    try {
      const url = isNew ? '/api/admin/projects' : `/api/admin/projects/${editingProject.id}`;
      const method = isNew ? 'POST' : 'PUT';
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'فشل حفظ المشروع');

      if (isNew) {
        setAdminProjects([...adminProjects, data.project]);
      } else {
        setAdminProjects(adminProjects.map((p) => (p.id === data.project.id ? data.project : p)));
      }
      setEditingProject(null);
      onRefreshPublic?.();
      onNotify('success', isNew ? 'تمت إضافة المشروع بنجاح!' : 'تم تحديث المشروع بنجاح!');
    } catch (err) {
      onNotify('error', err.message || 'خطأ أثناء حفظ المشروع');
    } finally {
      setSavingProject(false);
    }
  };

  const handleDeleteProject = async (proj) => {
    if (!window.confirm(`هل أنت متأكد من حذف مشروع "${proj.title}"؟`)) return;
    try {
      const res = await fetch(`/api/admin/projects/${proj.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('فشل حذف المشروع');
      setAdminProjects(adminProjects.filter((p) => p.id !== proj.id));
      onRefreshPublic?.();
      onNotify('success', 'تم حذف المشروع');
    } catch (err) {
      onNotify('error', err.message);
    }
  };

  const handleToggleVisible = async (proj) => {
    try {
      const res = await fetch(`/api/admin/projects/${proj.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...proj, visible: !proj.visible }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'فشل التحديث');
      setAdminProjects(adminProjects.map((p) => (p.id === proj.id ? data.project : p)));
      onRefreshPublic?.();
      onNotify('success', data.project.visible ? 'المشروع ظاهر الآن في الموقع' : 'تم إخفاء المشروع مؤقتاً');
    } catch (err) {
      onNotify('error', err.message);
    }
  };

  const handleMove = async (index, direction) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= adminProjects.length) return;
    const reordered = [...adminProjects];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIdx, 0, moved);
    setAdminProjects(reordered);

    try {
      const res = await fetch('/api/admin/projects/reorder', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ orderedIds: reordered.map((p) => p.id) }),
      });
      const data = await res.json();
      if (res.ok && data.projects) {
        setAdminProjects(data.projects);
        onRefreshPublic?.();
      }
    } catch (err) {
      onNotify('error', 'فشل حفظ الترتيب');
    }
  };

  return (
    <div>
      {/* Section Header Texts */}
      <div className="admin-card">
        <div className="admin-card-title">عناوين قسم المشاريع في الصفحة الأساسية</div>
        <p className="admin-card-desc">تحكم بالعنوان الرئيسي والوصف الذي يظهر أعلى قائمة المشاريع</p>

        <div className="admin-grid-2">
          <div className="admin-field">
            <label>الكلمة الأولى من العنوان</label>
            <input
              className="admin-input"
              value={projectsSection.title || ''}
              onChange={(e) => onChangeProjectsSection({ ...projectsSection, title: e.target.value })}
            />
          </div>
          <div className="admin-field">
            <label>الكلمة الملونة المتدرجة (Highlight)</label>
            <input
              className="admin-input"
              value={projectsSection.highlight || ''}
              onChange={(e) => onChangeProjectsSection({ ...projectsSection, highlight: e.target.value })}
            />
          </div>
        </div>

        <div className="admin-field">
          <label>الوصف الفرعي لقسم المشاريع</label>
          <input
            className="admin-input"
            value={projectsSection.subtitle || ''}
            onChange={(e) => onChangeProjectsSection({ ...projectsSection, subtitle: e.target.value })}
          />
        </div>

        <button type="button" className="admin-btn admin-btn-primary" disabled={savingSettings} onClick={onSaveSettings}>
          <FaSave /> {savingSettings ? 'جاري الحفظ...' : 'حفظ عناوين القسم'}
        </button>
      </div>

      {/* Project Editor Form (when adding or editing) */}
      {editingProject && (
        <div className="admin-card" style={{ border: '1px solid rgba(0, 240, 255, 0.45)', boxShadow: '0 0 30px rgba(0, 240, 255, 0.1)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div className="admin-card-title" style={{ marginBottom: 0 }}>
              {isNew ? '➕ إضافة مشروع جديد' : `✏️ تعديل المشروع: ${editingProject.title}`}
            </div>
            <button type="button" className="admin-btn" onClick={() => setEditingProject(null)}>
              <FaTimes /> إغلاق
            </button>
          </div>

          <form onSubmit={handleSaveProject}>
            <div className="admin-grid-2">
              <div className="admin-field">
                <label>اسم المشروع بالإنجليزي *</label>
                <input
                  className="admin-input"
                  required
                  value={editingProject.title}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  placeholder="مثال: CosmosERP System"
                />
              </div>

              <div className="admin-field">
                <label>حالة الظهور</label>
                <select
                  className="admin-select"
                  value={editingProject.visible ? 'true' : 'false'}
                  onChange={(e) => setEditingProject({ ...editingProject, visible: e.target.value === 'true' })}
                >
                  <option value="true">ظاهر في الموقع الأساسي</option>
                  <option value="false">مخفي مؤقتاً</option>
                </select>
              </div>
            </div>

            <div className="admin-field">
              <label>وصف المشروع بالإنجليزي</label>
              <textarea
                className="admin-textarea"
                rows="4"
                value={editingProject.description}
                onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                placeholder="اشرح مميزات المشروع والهدف منه..."
              />
            </div>

            {/* Arabic text, client and result */}
            <div className="admin-field">
              <label>اسم المشروع بالعربي</label>
              <input
                className="admin-input"
                value={editingProject.title_ar || ''}
                onChange={(e) => setEditingProject({ ...editingProject, title_ar: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label>وصف المشروع بالعربي</label>
              <textarea
                className="admin-textarea"
                rows="4"
                value={editingProject.description_ar || ''}
                onChange={(e) => setEditingProject({ ...editingProject, description_ar: e.target.value })}
              />
            </div>
            <div className="admin-grid-2">
              {[
                ['client_ar', 'من استخدم المشروع (عربي)', 'اسم المطعم أو الشركة'],
                ['client', 'من استخدم المشروع (إنجليزي)', 'Restaurant or company name'],
                ['result_ar', 'النتيجة: ماذا وفّر؟ (عربي)', 'وقت، أخطاء، أو مال، برقم حقيقي'],
                ['result', 'النتيجة: ماذا وفّر؟ (إنجليزي)', 'Time, errors, or money saved'],
              ].map(([key, label, placeholder]) => (
                <div className="admin-field" key={key}>
                  <label>{label}</label>
                  <input
                    className="admin-input"
                    value={editingProject[key] || ''}
                    onChange={(e) => setEditingProject({ ...editingProject, [key]: e.target.value })}
                    placeholder={placeholder}
                  />
                </div>
              ))}
            </div>

            {/* Tags */}
            <div className="admin-field">
              <label>التقنيات والأدوات المستخدمة (Tags)</label>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                {editingProject.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    style={{
                      background: 'rgba(0, 240, 255, 0.14)',
                      border: '1px solid rgba(0, 240, 255, 0.3)',
                      color: '#00f0ff',
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '0.85rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(idx)}
                      style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '0.85rem' }}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.6rem' }}>
                <input
                  className="admin-input"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addTag();
                    }
                  }}
                  placeholder="اكتب التقنية (مثل React, Python, PostgreSQL) ثم اضغط إضافة"
                />
                <button type="button" className="admin-btn" onClick={addTag}>
                  + إضافة تقنية
                </button>
              </div>
            </div>

            {/* Cover Image */}
            <MediaUploader
              label="صورة الغلاف الرئيسية للمشروع (Cover Image)"
              value={editingProject.image}
              onChange={(url) => setEditingProject({ ...editingProject, image: url })}
              token={token}
              accept="image/*"
              type="image"
              onNotify={onNotify}
            />

            {/* Multi-Image Gallery */}
            <div className="admin-field">
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FaImages color="#00f0ff" /> معرض صور إضافية للمشروع (يمكنك رفع عدة صور معاً)
              </label>
              <div className="upload-box">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
                  <input
                    ref={galleryFileRef}
                    type="file"
                    accept="image/*"
                    multiple
                    style={{ display: 'none' }}
                    onChange={handleGalleryFilesUpload}
                  />
                  <button
                    type="button"
                    className="admin-btn admin-btn-primary"
                    disabled={uploadingGallery}
                    onClick={() => galleryFileRef.current?.click()}
                  >
                    <FaCloudUploadAlt />
                    {uploadingGallery ? `جاري رفع الصور ${galleryProgress}` : 'رفع صور متعددة من الجهاز'}
                  </button>

                  <input
                    type="text"
                    className="admin-input"
                    style={{ flex: '1 1 200px', direction: 'ltr' }}
                    value={galleryUrlInput}
                    onChange={(e) => setGalleryUrlInput(e.target.value)}
                    placeholder="أو الصق رابط صورة إضافية هنا..."
                  />
                  <button type="button" className="admin-btn" onClick={addGalleryUrl}>
                    إضافة الرابط
                  </button>
                </div>

                {editingProject.gallery.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1rem' }}>
                    {editingProject.gallery.map((imgItem, idx) => {
                      const imgUrl = typeof imgItem === 'string' ? imgItem : imgItem.url;
                      return (
                        <div key={idx} style={{ position: 'relative', width: '105px', height: '76px' }}>
                          <img
                            src={imgUrl}
                            alt={`Gallery ${idx + 1}`}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              borderRadius: '8px',
                              border: '1px solid rgba(255,255,255,0.2)',
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => removeGalleryImage(idx)}
                            style={{
                              position: 'absolute',
                              top: '-6px',
                              left: '-6px',
                              width: '24px',
                              height: '24px',
                              borderRadius: '50%',
                              background: '#ef4444',
                              color: '#fff',
                              border: 'none',
                              cursor: 'pointer',
                              fontWeight: 'bold',
                            }}
                          >
                            ×
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Project Videos (File Upload + YouTube/Vimeo/URL) */}
            <div className="admin-field">
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FaVideo color="#00f0ff" /> فيديوهات المشروع (رفع فيديو من جهازك أو رابط يوتيوب / MP4)
              </label>
              <div className="upload-box">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '0.6rem' }}>
                  <input
                    type="text"
                    className="admin-input"
                    style={{ flex: '1 1 180px' }}
                    value={videoTitleInput}
                    onChange={(e) => setVideoTitleInput(e.target.value)}
                    placeholder="عنوان الفيديو (اختياري، مثل: شرح النظام)"
                  />
                  <input
                    ref={videoFileRef}
                    type="file"
                    accept="video/*"
                    multiple
                    style={{ display: 'none' }}
                    onChange={handleVideoFilesUpload}
                  />
                  <button
                    type="button"
                    className="admin-btn admin-btn-primary"
                    disabled={uploadingVideo}
                    onClick={() => videoFileRef.current?.click()}
                  >
                    <FaCloudUploadAlt />
                    {uploadingVideo ? `جاري رفع الفيديو ${videoProgress}%` : 'رفع فيديو من الجهاز'}
                  </button>
                </div>

                {uploadingVideo && (
                  <div className="progress-track" style={{ marginBottom: '0.75rem' }}>
                    <div className="progress-fill" style={{ width: `${videoProgress}%` }} />
                  </div>
                )}

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  <input
                    type="text"
                    className="admin-input"
                    style={{ flex: '1 1 240px', direction: 'ltr' }}
                    value={videoUrlInput}
                    onChange={(e) => setVideoUrlInput(e.target.value)}
                    placeholder="أو الصق رابط يوتيوب YouTube / فيميو / MP4 مباشر..."
                  />
                  <button type="button" className="admin-btn" onClick={addVideoByUrl}>
                    + إضافة رابط فيديو
                  </button>
                </div>

                {editingProject.videos.length > 0 && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
                    {editingProject.videos.map((vid, idx) => {
                      const parsed = parseVideoSource(vid.url);
                      return (
                        <div
                          key={idx}
                          style={{
                            background: 'rgba(0,0,0,0.5)',
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: '10px',
                            padding: '0.75rem',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', gap: '0.5rem' }}>
                            <input
                              className="admin-input"
                              style={{ padding: '0.4rem 0.65rem', fontSize: '0.85rem' }}
                              value={vid.title || ''}
                              onChange={(e) => {
                                const updated = [...editingProject.videos];
                                updated[idx] = { ...updated[idx], title: e.target.value };
                                setEditingProject({ ...editingProject, videos: updated });
                              }}
                            />
                            <button type="button" className="admin-btn admin-btn-danger" style={{ padding: '0.4rem 0.65rem' }} onClick={() => removeVideo(idx)}>
                              <FaTrash size={12} />
                            </button>
                          </div>
                          {parsed?.type === 'embed' ? (
                            <iframe
                              src={parsed.src.replace('autoplay=1&', '')}
                              title={vid.title}
                              style={{ width: '100%', aspectRatio: '16/9', border: 'none', borderRadius: '6px' }}
                              allowFullScreen
                            />
                          ) : (
                            <video
                              src={vid.url}
                              controls
                              style={{ width: '100%', maxHeight: '160px', borderRadius: '6px', background: '#000' }}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* External Links */}
            <div className="admin-grid-2">
              <div className="admin-field">
                <label>رابط معاينة الموقع الخارجي (Live Demo URL)</label>
                <input
                  className="admin-input"
                  style={{ direction: 'ltr' }}
                  value={editingProject.demo || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, demo: e.target.value })}
                  placeholder="https://example.vercel.app"
                />
              </div>

              <div className="admin-field">
                <label>رابط المستودع (GitHub URL)</label>
                <input
                  className="admin-input"
                  style={{ direction: 'ltr' }}
                  value={editingProject.github || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, github: e.target.value })}
                  placeholder="https://github.com/..."
                />
              </div>
            </div>

            <div className="admin-field">
              <label>رابط تجربة تفاعلية داخل نافذة الموقع (Iframe URL - اختياري)</label>
              <input
                className="admin-input"
                style={{ direction: 'ltr' }}
                value={editingProject.iframe || ''}
                onChange={(e) => setEditingProject({ ...editingProject, iframe: e.target.value })}
                placeholder="https://..."
              />
            </div>

            <div style={{ display: 'flex', gap: '0.8rem', marginTop: '1.25rem' }}>
              <button type="submit" className="admin-btn admin-btn-primary" disabled={savingProject || uploadingVideo || uploadingGallery}>
                <FaSave /> {savingProject ? 'جاري حفظ المشروع...' : isNew ? 'إضافة المشروع وحفظه' : 'حفظ تعديلات المشروع'}
              </button>
              <button type="button" className="admin-btn" onClick={() => setEditingProject(null)}>
                إلغاء
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Projects List */}
      <div className="admin-card">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <div className="admin-card-title" style={{ marginBottom: '0.2rem' }}>
              إدارة المشاريع ({adminProjects.length})
            </div>
            <p className="admin-card-desc" style={{ marginBottom: 0 }}>
              أضف مشاريعك، ارفع صورها وفيديوهاتها، وتحكم بترتيب ظهورها في الصفحة الأساسية
            </p>
          </div>
          <button type="button" className="admin-btn admin-btn-primary" onClick={startNewProject}>
            <FaPlus /> إضافة مشروع جديد
          </button>
        </div>

        {adminProjects.length === 0 ? (
          <p style={{ color: '#94a3b8', textAlign: 'center', padding: '2rem 0' }}>لا توجد مشاريع حالياً. اضغط "إضافة مشروع جديد" للبدء.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {adminProjects.map((proj, idx) => {
              const vidCount = (Array.isArray(proj.videos) ? proj.videos.length : 0) || (proj.video ? 1 : 0);
              const imgCount = (proj.image ? 1 : 0) + (Array.isArray(proj.gallery) ? proj.gallery.length : 0);
              return (
                <div
                  key={proj.id}
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1rem',
                    borderRadius: '12px',
                    background: 'rgba(0,0,0,0.35)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    opacity: proj.visible === false ? 0.55 : 1,
                  }}
                >
                  {proj.image ? (
                    <img
                      src={proj.image}
                      alt={proj.title}
                      style={{ width: '92px', height: '66px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }}
                    />
                  ) : (
                    <div
                      style={{
                        width: '92px',
                        height: '66px',
                        borderRadius: '8px',
                        background: 'rgba(255,255,255,0.06)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.75rem',
                        color: '#94a3b8',
                        flexShrink: 0,
                      }}
                    >
                      بدون صورة
                    </div>
                  )}

                  <div style={{ flex: '1 1 220px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <h4 style={{ fontSize: '1.05rem', color: '#fff' }}>{proj.title}</h4>
                      {proj.visible === false && (
                        <span style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '12px', background: 'rgba(239,68,68,0.2)', color: '#fca5a5' }}>
                          مخفي
                        </span>
                      )}
                      {imgCount > 0 && (
                        <span style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '12px', background: 'rgba(255,255,255,0.08)', color: '#cbd5e1' }}>
                          📷 {imgCount}
                        </span>
                      )}
                      {vidCount > 0 && (
                        <span style={{ fontSize: '0.75rem', padding: '2px 8px', borderRadius: '12px', background: 'rgba(0,240,255,0.14)', color: '#00f0ff' }}>
                          🎬 {vidCount} فيديو
                        </span>
                      )}
                    </div>
                    <p style={{ color: '#94a3b8', fontSize: '0.86rem', marginTop: '0.25rem' }}>
                      {(proj.description || '').slice(0, 120)}
                      {(proj.description || '').length > 120 ? '...' : ''}
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="admin-btn"
                      style={{ padding: '0.5rem 0.7rem' }}
                      disabled={idx === 0}
                      onClick={() => handleMove(idx, -1)}
                      title="تحريك لأعلى"
                    >
                      <FaArrowUp />
                    </button>
                    <button
                      type="button"
                      className="admin-btn"
                      style={{ padding: '0.5rem 0.7rem' }}
                      disabled={idx === adminProjects.length - 1}
                      onClick={() => handleMove(idx, 1)}
                      title="تحريك لأسفل"
                    >
                      <FaArrowDown />
                    </button>
                    <button
                      type="button"
                      className="admin-btn"
                      style={{ padding: '0.5rem 0.75rem' }}
                      onClick={() => handleToggleVisible(proj)}
                      title={proj.visible === false ? 'إظهار' : 'إخفاء'}
                    >
                      {proj.visible === false ? <FaEye /> : <FaEyeSlash />}
                    </button>
                    <button
                      type="button"
                      className="admin-btn admin-btn-primary"
                      style={{ padding: '0.5rem 0.9rem' }}
                      onClick={() => startEditProject(proj)}
                    >
                      <FaEdit /> تعديل
                    </button>
                    <button
                      type="button"
                      className="admin-btn admin-btn-danger"
                      style={{ padding: '0.5rem 0.75rem' }}
                      onClick={() => handleDeleteProject(proj)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

