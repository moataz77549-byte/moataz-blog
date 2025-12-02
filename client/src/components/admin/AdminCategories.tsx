import { useState } from 'react';
import { Plus, Edit2, Trash2 } from 'lucide-react';

interface Category {
  id: number;
  name: string;
  slug: string;
  description: string | null;
}

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([
    { id: 1, name: 'مقالات متفرقة', slug: 'articles', description: null },
    { id: 2, name: 'من بطون الكتب', slug: 'books', description: null },
    { id: 3, name: 'سيرة وتاريخ', slug: 'history', description: null },
    { id: 4, name: 'معلومات طبية', slug: 'medical', description: null },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', slug: '', description: '' });

  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]/g, '');
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newName = e.target.value;
    setFormData({
      ...formData,
      name: newName,
      slug: !editingId ? generateSlug(newName) : formData.slug,
    });
  };

  const handleAddCategory = () => {
    if (!formData.name.trim()) {
      alert('يرجى إدخال اسم القسم');
      return;
    }

    if (editingId) {
      setCategories(
        categories.map(c =>
          c.id === editingId
            ? { ...c, name: formData.name, slug: formData.slug, description: formData.description }
            : c
        )
      );
      setEditingId(null);
    } else {
      const newCategory: Category = {
        id: Math.max(...categories.map(c => c.id), 0) + 1,
        name: formData.name,
        slug: formData.slug || generateSlug(formData.name),
        description: formData.description || null,
      };
      setCategories([...categories, newCategory]);
    }

    setFormData({ name: '', slug: '', description: '' });
    setShowForm(false);
  };

  const handleEditCategory = (category: Category) => {
    setFormData({
      name: category.name,
      slug: category.slug,
      description: category.description || '',
    });
    setEditingId(category.id);
    setShowForm(true);
  };

  const handleDeleteCategory = (id: number) => {
    if (confirm('هل أنت متأكد من حذف هذا القسم؟')) {
      setCategories(categories.filter(c => c.id !== id));
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ name: '', slug: '', description: '' });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">إدارة الأقسام</h2>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            قسم جديد
          </button>
        )}
      </div>

      {showForm && (
        <div className="bg-card rounded-lg shadow-md p-6 mb-6 space-y-4">
          <h3 className="text-xl font-bold">
            {editingId ? 'تعديل القسم' : 'إضافة قسم جديد'}
          </h3>

          <div>
            <label className="block text-sm font-semibold mb-2">اسم القسم</label>
            <input
              type="text"
              value={formData.name}
              onChange={handleNameChange}
              placeholder="أدخل اسم القسم"
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">الرابط (Slug)</label>
            <input
              type="text"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              placeholder="category-slug"
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">الوصف</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="أدخل وصف القسم (اختياري)"
              rows={3}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex gap-4 pt-4 border-t border-border">
            <button
              onClick={handleAddCategory}
              className="btn-primary"
            >
              {editingId ? 'تحديث القسم' : 'إضافة القسم'}
            </button>
            <button
              onClick={handleCancel}
              className="btn-secondary"
            >
              إلغاء
            </button>
          </div>
        </div>
      )}

      {categories.length === 0 ? (
        <div className="text-center py-12 bg-card rounded-lg">
          <p className="text-muted-foreground mb-4">لا توجد أقسام حالياً</p>
        </div>
      ) : (
        <div className="bg-card rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="px-6 py-4 text-right font-semibold">الاسم</th>
                <th className="px-6 py-4 text-right font-semibold">الرابط</th>
                <th className="px-6 py-4 text-right font-semibold">الوصف</th>
                <th className="px-6 py-4 text-right font-semibold">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {categories.map(category => (
                <tr key={category.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 font-semibold">{category.name}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{category.slug}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {category.description || '-'}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditCategory(category)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="تعديل"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(category.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="حذف"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
