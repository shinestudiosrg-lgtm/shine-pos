import React, { useState } from 'react';
import {
  UserCheck,
  Clock,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  User,
  Mail,
  Phone,
  Calendar,
  Trash2,
  Plus,
  Edit,
  X,
  KeyRound
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Karyawan() {
  const {
    users,
    approveEmployee,
    rejectEmployee,
    deleteEmployee,
    toggleUserRole,
    addUserByOwner,
    editUserByOwner,
    currentUser
  } = useAuth();

  const pendingUsers = users.filter(u => u.status === 'pending');
  const activeUsers = users.filter(u => u.status === 'approved');

  const [activeTab, setActiveTab] = useState(pendingUsers.length > 0 ? 'pending' : 'active');
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formErr, setFormErr] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'karyawan'
  });

  const handleOpenAddModal = () => {
    setEditingUser(null);
    setFormErr('');
    setFormData({
      name: '',
      email: '',
      phone: '',
      password: '',
      role: 'karyawan'
    });
    setShowModal(true);
  };

  const handleOpenEditModal = (user) => {
    setEditingUser(user);
    setFormErr('');
    setFormData({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      password: '',
      role: user.role || 'karyawan'
    });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormErr('');

    if (editingUser) {
      const res = editUserByOwner(editingUser.id, formData);
      if (!res.success) {
        setFormErr(res.message);
        return;
      }
    } else {
      const res = addUserByOwner(formData);
      if (!res.success) {
        setFormErr(res.message);
        return;
      }
      setActiveTab('active');
    }
    setShowModal(false);
  };

  const handleDeleteResigned = (user) => {
    if (confirm(`Apakah Anda yakin ingin menghapus akun "${user.name}" dari sistem? Perubahan akan langsung tersinkron ke database.`)) {
      deleteEmployee(user.id);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl md:text-2xl font-black text-[#032653] dark:text-white tracking-tight">Manajemen Akun & Karyawan Studio</h1>
            {pendingUsers.length > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#ffd028] text-[#032653] border border-[#032653] font-black text-xs animate-bounce shadow-sm">
                {pendingUsers.length} Permintaan Baru
              </span>
            )}
          </div>
          <p className="text-xs text-[#5d6878] dark:text-white/70 font-semibold">
            Tambah akun baru, edit password/data staf, setujui pendaftaran, atau hapus akun yang sudah resign langsung dari aplikasi.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ffd028] text-[#032653] border-2 border-[#032653] font-black text-xs shadow-[3px_3px_0_#032653] hover:shadow-[4px_4px_0_#032653] active:translate-x-[1px] active:translate-y-[1px] transition-all"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Tambah Akun Baru</span>
        </button>
      </div>

      {/* Tab Selector */}
      <div className="flex items-center gap-3 border-b-2 border-[#d9e1ec] dark:border-white/10 pb-3">
        <button
          onClick={() => setActiveTab('pending')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black text-xs transition-all ${
            activeTab === 'pending'
              ? 'bg-[#ffd028] text-[#032653] border-2 border-[#032653] shadow-[2px_2px_0_#032653]'
              : 'bg-white dark:bg-[#06346b] text-[#5d6878] dark:text-white/70 border-2 border-[#d9e1ec] dark:border-white/10 hover:border-[#032653]'
          }`}
        >
          <Clock className="w-4 h-4 stroke-[2.5]" />
          <span>Menunggu Persetujuan ({pendingUsers.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('active')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black text-xs transition-all ${
            activeTab === 'active'
              ? 'bg-[#032653] text-white border-2 border-[#032653] shadow-[2px_2px_0_#ffd028]'
              : 'bg-white dark:bg-[#06346b] text-[#5d6878] dark:text-white/70 border-2 border-[#d9e1ec] dark:border-white/10 hover:border-[#032653]'
          }`}
        >
          <UserCheck className="w-4 h-4 stroke-[2.5]" />
          <span>Akun Aktif Terdaftar ({activeUsers.length})</span>
        </button>
      </div>

      {/* Tab Content: Pending Approval */}
      {activeTab === 'pending' && (
        <div className="space-y-4">
          {pendingUsers.length === 0 ? (
            <div className="shine-card p-12 text-center text-[#5d6878] dark:text-white/60 text-xs font-bold">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3 opacity-70" />
              <p className="font-black text-base text-[#032653] dark:text-white">Tidak Ada Antrean Pendaftaran Karyawan</p>
              <p className="mt-1">Semua pendaftaran akun kasir telah diproses atau Anda dapat langsung klik "Tambah Akun Baru".</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pendingUsers.map((user) => (
                <div key={user.id} className="shine-card p-5 space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#ffd028] text-[#032653] border-2 border-[#032653] font-black text-sm flex items-center justify-center shadow-[2px_2px_0_#032653]">
                        <User className="w-5 h-5 stroke-[2.5]" />
                      </div>
                      <div>
                        <h3 className="font-black text-sm text-[#032653] dark:text-white">{user.name}</h3>
                        <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-[#ffd028] text-[#032653] border border-[#032653] uppercase shadow-sm">
                          Pending Approval
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-[#5d6878] dark:text-white/80 bg-[#f4f7fb] dark:bg-[#032653] border border-[#d9e1ec] dark:border-white/10 p-3 rounded-xl font-medium">
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-[#063b7a] dark:text-[#ffd028]" />
                      <span className="truncate font-bold text-[#032653] dark:text-white">{user.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#063b7a] dark:text-[#ffd028]" />
                      <span className="font-bold text-[#032653] dark:text-white">{user.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-[#5d6878] dark:text-white/60">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{new Date(user.registeredAt).toLocaleString('id-ID')}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => rejectEmployee(user.id)}
                      className="flex-1 py-2 rounded-xl bg-white dark:bg-[#06346b] border-2 border-rose-400 text-rose-700 font-black text-xs flex items-center justify-center gap-1.5 hover:bg-rose-50 transition-all"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Tolak</span>
                    </button>
                    <button
                      onClick={() => approveEmployee(user.id)}
                      className="flex-1 py-2 rounded-xl bg-[#032653] text-white border-2 border-[#032653] font-black text-xs shadow-[2px_2px_0_#ffd028] flex items-center justify-center gap-1.5 hover:bg-[#063b7a] transition-all"
                    >
                      <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                      <span>Setujui</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab Content: Active Employees */}
      {activeTab === 'active' && (
        <div className="shine-table-wrap">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#032653] text-white">
                <tr>
                  <th className="p-4 font-black uppercase text-[11px]">Nama Akun</th>
                  <th className="p-4 font-black uppercase text-[11px]">Username / Email</th>
                  <th className="p-4 font-black uppercase text-[11px]">No. HP</th>
                  <th className="p-4 font-black uppercase text-[11px]">Role Akses</th>
                  <th className="p-4 font-black uppercase text-[11px]">Status</th>
                  <th className="p-4 font-black uppercase text-[11px] text-right">Aksi Owner</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d9e1ec] dark:divide-white/10 bg-white dark:bg-[#06346b] text-[#101828] dark:text-white">
                {activeUsers.map((user) => {
                  const isUserOwner = user.role === 'owner';
                  const isCurrentLoggedUser = user.id === currentUser?.id;

                  return (
                    <tr key={user.id} className="hover:bg-[#f4f7fb] dark:hover:bg-white/5 transition-colors">
                      <td className="p-4 font-black text-[#032653] dark:text-white">
                        <div className="flex items-center gap-2">
                          <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black border border-[#032653] ${
                            isUserOwner ? 'bg-[#ffd028] text-[#032653]' : 'bg-[#e8f0ff] text-[#063b7a]'
                          }`}>
                            {isUserOwner ? <ShieldCheck className="w-4 h-4" /> : <User className="w-4 h-4" />}
                          </div>
                          <span>{user.name}</span>
                          {isCurrentLoggedUser && (
                            <span className="text-[10px] bg-[#ffd028] text-[#032653] border border-[#032653] px-1.5 py-0.5 rounded font-black">
                              Anda
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-4 text-[#5d6878] dark:text-white/70 font-semibold">{user.email}</td>
                      <td className="p-4 text-[#5d6878] dark:text-white/70 font-semibold">{user.phone}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-lg font-black text-[10px] uppercase border ${
                          isUserOwner 
                            ? 'bg-[#ffd028] text-[#032653] border-[#032653]' 
                            : 'bg-[#e8f0ff] text-[#063b7a] border-[#c7d9f7]'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 rounded-lg bg-[#e6f9ed] text-[#0e7036] border border-[#a3e6be] text-[10px] font-black">
                          Aktif Terverifikasi
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleOpenEditModal(user)}
                            className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#032653] border-2 border-[#032653] text-[#032653] dark:text-white text-[11px] font-black flex items-center gap-1 hover:bg-[#ffd028] hover:text-[#032653] transition-colors"
                            title="Edit Akun / Reset Password"
                          >
                            <Edit className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>

                          {!isCurrentLoggedUser && (
                            <>
                              <button
                                onClick={() => toggleUserRole(user.id, isUserOwner ? 'karyawan' : 'owner')}
                                className="px-2.5 py-1.5 rounded-lg bg-[#e8f0ff] dark:bg-[#032653] border-2 border-[#063b7a] text-[#063b7a] dark:text-[#ffd028] text-[11px] font-black hover:bg-[#ffd028] hover:text-[#032653] transition-colors"
                              >
                                Jadi {isUserOwner ? 'Kasir' : 'Owner'}
                              </button>
                              <button
                                onClick={() => handleDeleteResigned(user)}
                                className="px-2.5 py-1.5 rounded-lg bg-rose-100 border-2 border-rose-400 text-rose-700 text-[11px] font-black flex items-center gap-1 hover:bg-rose-500 hover:text-white transition-colors"
                                title="Hapus Akun"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Hapus</span>
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal Add / Edit Account */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#032653]/80 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="w-full max-w-md shine-card p-6 my-auto animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b-2 border-[#d9e1ec] dark:border-white/10 mb-4">
              <h3 className="font-black text-[#032653] dark:text-white text-base">
                {editingUser ? `Edit Akun: ${editingUser.name}` : 'Tambah Akun Kasir / Owner Baru'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg bg-[#f4f7fb] dark:bg-white/10 text-[#032653] dark:text-white hover:bg-[#ffd028] hover:text-[#032653] transition-colors"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {formErr && (
              <div className="mb-4 p-3 rounded-xl bg-rose-100 border-2 border-rose-400 text-rose-700 text-xs font-bold">
                {formErr}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-black text-[#032653] dark:text-[#ffd028] mb-1">Nama Lengkap *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Contoh: Riana Kasir"
                  className="shine-input"
                />
              </div>

              <div>
                <label className="block font-black text-[#032653] dark:text-[#ffd028] mb-1">Username / Email Login *</label>
                <input
                  type="text"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Contoh: riana"
                  className="shine-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-black text-[#032653] dark:text-[#ffd028] mb-1">No. HP / WhatsApp</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="0851..."
                    className="shine-input"
                  />
                </div>
                <div>
                  <label className="block font-black text-[#032653] dark:text-[#ffd028] mb-1">Role Akses *</label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="shine-input"
                  >
                    <option value="karyawan">Karyawan / Kasir</option>
                    <option value="owner">Owner</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-black text-[#032653] dark:text-[#ffd028] mb-1 flex items-center gap-1">
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>{editingUser ? 'Password Baru (Kosongkan jika tidak diubah)' : 'Password Login *'}</span>
                </label>
                <input
                  type="text"
                  required={!editingUser}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder={editingUser ? 'Isi untuk reset password' : 'Contoh: kasir123'}
                  className="shine-input font-mono"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2.5 rounded-xl bg-white dark:bg-[#06346b] border-2 border-[#032653] text-[#032653] dark:text-white font-black text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-[#ffd028] text-[#032653] border-2 border-[#032653] font-black text-xs shadow-[2px_2px_0_#032653]"
                >
                  {editingUser ? 'Simpan Perubahan' : 'Buat Akun Sekarang'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
