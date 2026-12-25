import React from 'react';
import { FaPlus, FaSave, FaTrash } from 'react-icons/fa';

const itemStyle = {
  padding: '1.15rem',
  borderRadius: '12px',
  background: 'rgba(0,0,0,0.35)',
  border: '1px solid rgba(255,255,255,0.08)',
  marginBottom: '1rem',
};

function Field({ label, value, onChange, placeholder, rows }) {
  const Control = rows ? 'textarea' : 'input';
  return (
    <div className="admin-field">
      <label>{label}</label>
      <Control
        className={rows ? 'admin-textarea' : 'admin-input'}
        rows={rows}
        value={value || ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function SectionTitles({ section, onChange }) {
  return (
    <>
      <div className="admin-grid-2">
        <Field label="الكلمة الأولى من العنوان" value={section.title} onChange={(title) => onChange({ title })} />
        <Field label="الكلمة الملونة" value={section.highlight} onChange={(highlight) => onChange({ highlight })} />
      </div>
      <Field label="العنوان الفرعي" value={section.subtitle} onChange={(subtitle) => onChange({ subtitle })} />
    </>
  );
}

export default function OffersAdminTab({ packages, testimonials, onChange, onSave, saving }) {
  const changePackages = (patch) => onChange('packages', patch);
  const changeTestimonials = (patch) => onChange('testimonials', patch);

  const patchItem = (items, id, patch) => items.map((item) => (item.id === id ? { ...item, ...patch } : item));
  const lines = (list) => (list || []).join('\n');

  const saveButton = (
    <button type="button" className="admin-btn admin-btn-primary" disabled={saving} onClick={onSave}>
      <FaSave /> {saving ? 'جاري الحفظ...' : 'حفظ'}
    </button>
  );

  return (
    <div>
      <div className="admin-card">
        <div className="admin-card-title">الباقات والأسعار</div>
        <p className="admin-card-desc">إذا تركت السعر فارغاً يظهر للزائر «السعر حسب احتياجك»</p>
        <SectionTitles section={packages} onChange={changePackages} />

        {packages.items.map((item) => {
          const patch = (next) => changePackages({ items: patchItem(packages.items, item.id, next) });
          return (
            <div key={item.id} style={itemStyle}>
              <div className="admin-grid-2">
                <Field label="اسم الباقة (عربي)" value={item.name_ar} onChange={(name_ar) => patch({ name_ar })} />
                <Field label="اسم الباقة (إنجليزي)" value={item.name} onChange={(name) => patch({ name })} />
              </div>
              <Field label="السعر يبدأ من (مع العملة)" value={item.price} onChange={(price) => patch({ price })} />
              <div className="admin-grid-2">
                <Field
                  label="المميزات بالعربي (كل ميزة بسطر)"
                  rows={4}
                  value={lines(item.features_ar)}
                  onChange={(text) => patch({ features_ar: text.split('\n') })}
                />
                <Field
                  label="المميزات بالإنجليزي (كل ميزة بسطر)"
                  rows={4}
                  value={lines(item.features)}
                  onChange={(text) => patch({ features: text.split('\n') })}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={Boolean(item.featured)} onChange={(e) => patch({ featured: e.target.checked })} />
                  إبراز هذه الباقة
                </label>
                <button
                  type="button"
                  className="admin-btn admin-btn-danger"
                  aria-label="حذف الباقة"
                  onClick={() => changePackages({ items: packages.items.filter((other) => other.id !== item.id) })}
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          );
        })}

        <div style={{ display: 'flex', gap: '0.6rem' }}>
          <button
            type="button"
            className="admin-btn"
            onClick={() =>
              changePackages({
                items: [
                  ...packages.items,
                  { id: `pk_${Date.now()}`, name_ar: 'باقة جديدة', name: 'New package', price: '', featured: false, features_ar: [], features: [] },
                ],
              })
            }
          >
            <FaPlus /> إضافة باقة
          </button>
          {saveButton}
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card-title">آراء العملاء</div>
        <p className="admin-card-desc">القسم مخفي في الموقع حتى تضيف أول رأي حقيقي بالاسم والنص</p>
        <SectionTitles section={testimonials} onChange={changeTestimonials} />

        {testimonials.items.map((item) => {
          const patch = (next) => changeTestimonials({ items: patchItem(testimonials.items, item.id, next) });
          return (
            <div key={item.id} style={itemStyle}>
              <div className="admin-grid-2">
                <Field label="اسم العميل" value={item.name} onChange={(name) => patch({ name })} />
                <Field label="اسم المحل أو الشركة" value={item.business} onChange={(business) => patch({ business })} />
              </div>
              <Field label="ماذا قال العميل" rows={3} value={item.text} onChange={(text) => patch({ text })} />
              <button
                type="button"
                className="admin-btn admin-btn-danger"
                aria-label="حذف الرأي"
                onClick={() => changeTestimonials({ items: testimonials.items.filter((other) => other.id !== item.id) })}
              >
                <FaTrash />
              </button>
            </div>
          );
        })}

        <div style={{ display: 'flex', gap: '0.6rem' }}>
          <button
            type="button"
            className="admin-btn"
            onClick={() =>
              changeTestimonials({ items: [...testimonials.items, { id: `ts_${Date.now()}`, name: '', business: '', text: '' }] })
            }
          >
            <FaPlus /> إضافة رأي
          </button>
          {saveButton}
        </div>
      </div>
    </div>
  );
}
