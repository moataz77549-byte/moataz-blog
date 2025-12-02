import { useState } from 'react';
import { Plus, Edit2, Trash2, Shield, User } from 'lucide-react';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'user' | 'admin';
  createdAt: Date;
}

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: 'معتز العلقمي',
      email: 'admin@example.com',
      role: 'admin',
      createdAt: new Date(),
    },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', role: 'user' as 'user' | 'admin' });

  const handleAddUser = () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      alert('يرجى ملء جميع الحقول');
      return;
    }

    if (editingId) {
      setUsers(
        users.map(u =>
          u.id === editingId
            ? { ...u, name: formData.name, email: formData.email, role: formData.role }
            : u
        )
      );
      setEditingId(null);
    } else {
      const newUser: User = {
        id: Math.max(...users.map(u => u.id), 0) + 1,
        name: formData.name,
        email: formData.email,
        role: formData.role as 'user' | 'admin',
        createdAt: new Date(),
      };
      setUsers([...users, newUser]);
    }

    setFormData({ name: '', email: '', role: 'user' as 'user' | 'admin' });
    setShowForm(false);
  };

  const handleEditUser = (user: User) => {
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
    });
    setEditingId(user.id);
    setShowForm(true);
  };

  const handleDeleteUser = (id: number) => {
    if (confirm('هل أنت متأكد من حذف هذا المستخدم؟')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ name: '', email: '', role: 'user' as 'user' | 'admin' });
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">إدارة المستخدمين</h2>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            مستخدم جديد
          </button>
        )}
      </div>

      {showForm && (
        <div className="bg-card rounded-lg shadow-md p-6 mb-6 space-y-4">
          <h3 className="text-xl font-bold">
            {editingId ? 'تعديل المستخدم' : 'إضافة مستخدم جديد'}
          </h3>

          <div>
            <label className="block text-sm font-semibold mb-2">الاسم</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="أدخل اسم المستخدم"
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">البريد الإلكتروني</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="user@example.com"
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">الدور</label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value as 'user' | 'admin' })}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="user">مستخدم</option>
              <option value="admin">مسؤول</option>
            </select>
          </div>

          <div className="flex gap-4 pt-4 border-t border-border">
            <button
              onClick={handleAddUser}
              className="btn-primary"
            >
              {editingId ? 'تحديث المستخدم' : 'إضافة المستخدم'}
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

      {users.length === 0 ? (
        <div className="text-center py-12 bg-card rounded-lg">
          <p className="text-muted-foreground mb-4">لا يوجد مستخدمون حالياً</p>
        </div>
      ) : (
        <div className="bg-card rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-muted">
              <tr>
                <th className="px-6 py-4 text-right font-semibold">الاسم</th>
                <th className="px-6 py-4 text-right font-semibold">البريد الإلكتروني</th>
                <th className="px-6 py-4 text-right font-semibold">الدور</th>
                <th className="px-6 py-4 text-right font-semibold">تاريخ الإنشاء</th>
                <th className="px-6 py-4 text-right font-semibold">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map(user => (
                <tr key={user.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 font-semibold">{user.name}</td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold w-fit ${
                      user.role === 'admin'
                        ? 'bg-purple-100 text-purple-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {user.role === 'admin' ? (
                        <Shield className="w-3 h-3" />
                      ) : (
                        <User className="w-3 h-3" />
                      )}
                      {user.role === 'admin' ? 'مسؤول' : 'مستخدم'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {formatDate(user.createdAt)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditUser(user)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="تعديل"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteUser(user.id)}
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
