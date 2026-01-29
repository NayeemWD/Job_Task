import React, { useState } from 'react';

const PasswordSetting = () => {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (form.newPassword !== form.confirmPassword) {
      setError('New passwords do not match');
      return;
    }
    setError('');
    // TODO: call API to change password
    alert('Password changed');
    setForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
    setOpen(false);
  };

  return (
    <div className="p-6">
      <div className="max-w-3xl">
        <button
          onClick={() => setOpen(true)}
          className="gradient-dashboard-btn h-10 text-sm px-4 rounded-md"
        >
          Change Password
        </button>

        {open && (
          <form onSubmit={handleSave} className="mt-6">
            <div className="grid grid-cols-1 gap-4 max-w-md">
              <div>
                <label className="text-sm text-white/60 block mb-1">Old Password</label>
                <input
                  type="password"
                  name="oldPassword"
                  value={form.oldPassword}
                  onChange={handleChange}
                  className="w-full bg-black/40 text-white rounded-md px-3 py-2 focus:border-green-400 outline-none"
                />
              </div>

              <div>
                <label className="text-sm text-white/60 block mb-1">New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  value={form.newPassword}
                  onChange={handleChange}
                  className="w-full bg-black/40 text-white rounded-md px-3 py-2 focus:border-green-400 outline-none"
                />
              </div>

              <div>
                <label className="text-sm text-white/60 block mb-1">Confirm New Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  className="w-full bg-black/40 text-white rounded-md px-3 py-2 focus:border-green-400 outline-none"
                />
              </div>

              {error && <div className="text-sm text-red-400">{error}</div>}

              <div className="flex justify-center mt-4">
                <button type="submit" className="bg-green-400 hover:bg-green-500 text-black font-semibold rounded-full px-12 py-3 shadow-md">
                  Save Password
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default PasswordSetting;