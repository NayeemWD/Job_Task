import React, { useState } from "react";

const initialUser = {
  name: "Jane D.",
  email: "jane@gmail.com",
  store: "Ubreakfix Store",
  address: "123 Main Street, New York",
  avatar: "/image/Profile.png",
};

const EditPorile = ({ onSave }) => {
  const [form, setForm] = useState({ ...initialUser });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    // For now just call onSave. Integrate save logic as needed.
    if (onSave) {
      onSave();
    }
  };

  return (
    <div className="mt-6">
      <div className="flex flex-wrap w-full items-start gap-6">
        <form onSubmit={handleSave} className="w-full sm:w-[70%]">
          <div className="grid grid-cols-2  gap-6">
            <div>
              <label className="text-sm text-white/60 block mb-1">
                Full Name
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full bg-black/40 text-white rounded-md px-3 py-2 focus:border-green-400 outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-white/60 block mb-1">Email</label>
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full bg-black/40 text-white rounded-md px-3 py-2 focus:border-green-400 outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-white/60 block mb-1">
                Store Name
              </label>
              <input
                name="store"
                value={form.store}
                onChange={handleChange}
                className="w-full bg-black/40 text-white rounded-md px-3 py-2 focus:border-green-400 outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-white/60 block mb-1">
                Store Address
              </label>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                className="w-full bg-black/40 text-white rounded-md px-3 py-2 focus:border-green-400 outline-none"
              />
            </div>
          </div>
          <div className="flex justify-center  mt-6">
            <button
              type="submit"
              className="bg-green-400 hover:bg-green-500 text-black font-semibold rounded-full px-12 py-3 shadow-md w-8/12"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditPorile;
