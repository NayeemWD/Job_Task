import React, { useState } from "react";
import { SlCalender } from "react-icons/sl";
import { LuNotebookText } from "react-icons/lu";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { TbAlertCircle } from "react-icons/tb";
import { MdOutlineContentCopy } from "react-icons/md";





const rows = [
  { name: 'Jane.D', phone: '01960685765', mail: 'admin@gmail.com', device: 'Apple/Iphone 13pro', repair: 'Screen', date: '02/06/2026', slot: 1, start: '09:00' },
  { name: 'Jane.D', phone: '01960685765', mail: 'admin@gmail.com', device: 'Apple/Iphone 13pro', repair: 'Screen', date: '02/06/2026', slot: 1, start: '10:00' },
  { name: 'Jane.D', phone: '01960685765', mail: 'admin@gmail.com', device: 'Apple/Iphone 13pro', repair: 'Screen', date: '02/06/2026', slot: 1, start: '11:00' },
  { name: 'Jane.D', phone: '01960685765', mail: 'admin@gmail.com', device: 'Apple/Iphone 13pro', repair: 'Screen', date: '02/06/2026', slot: 1, start: '12:00' },
  { name: 'Jane.D', phone: '01960685765', mail: 'admin@gmail.com', device: 'Apple/Iphone 13pro', repair: 'Screen', date: '02/06/2026', slot: 1, start: '02:00' },
  { name: 'Jane.D', phone: '01960685765', mail: 'admin@gmail.com', device: 'Apple/Iphone 13pro', repair: 'Screen', date: '02/06/2026', slot: 1, start: '03:00' },
];

const Appointments = () => {
  const [linkCopied, setLinkCopied] = useState(false);
  const bookingLink = 'https://techstore.com/book?id=store123';

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(bookingLink);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="p-6 h-screen bg-linear-to-br from-[#020618] via-[#162456] to-[#0f172b]">
      {/* Top summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 rounded-lg bg-[#0b1724]">
          <div className="flex gap-2 items-center text-sm text-white/60"><span><LuNotebookText className="text-[#51A2FF] text-xl" />

</span> Total Booked</div>
          <div className="text-2xl font-semibold text-white mt-2">34</div>
          <div className="text-sm text-emerald-400 mt-1">+8 this week</div>
        </div>
        <div className="p-4 rounded-lg bg-[#0b1724]">
          <div className="flex gap-2 items-center text-sm text-white/60"> <span><IoMdCheckmarkCircleOutline className="text-[#05DF72] text-xl" />
</span>AI Booked</div>
          <div className="text-2xl font-semibold text-white mt-2">28</div>
          <div className="text-sm text-white/60 mt-1">82% of total</div>
        </div>
        <div className="p-4 rounded-lg bg-[#0b1724]">
          <div className="flex gap-2 items-center text-sm text-white/60"> <span><TbAlertCircle className="text-[#FDC700 ] text-xl"    />
</span>Pending</div>
          <div className="text-2xl font-semibold text-white mt-2">3</div>
          <div className="text-sm text-white/60 mt-1">Awaiting confirmation</div>
        </div>
      </div>

      {/* Booking link */}
      <div className="mb-6">
        <label className="text-sm text-white/60 mb-2 block">Booking Link</label>
        <div className="flex items-center gap-4">
          <div className="flex-1 bg-[#071226] rounded-lg p-3 flex items-center justify-between border border-[rgba(255,255,255,0.04)]">
            <div className="text-sm text-white/60 truncate">{bookingLink}</div>
            <button onClick={copyLink} className="ml-4 flex items-center gap-2 py-2 px-4 rounded-md border border-[rgba(255,255,255,0.06)] gradient-dashboard-btn shadow- text-white"> <span><MdOutlineContentCopy />
</span>
              {linkCopied ? 'Copied' : 'Copy Link'}
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg bg-[#0b1724] p-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-white/80 border-separate" style={{ borderSpacing: 0 }}>
            <thead>
              <tr className="bg-[rgba(255,255,255,0.02)]">
                <th className="text-left p-4 text-white/60">Client Name</th>
                <th className="text-left p-4 text-white/60">Client Phone</th>
                <th className="text-left p-4 text-white/60">Client mail</th>
                <th className="text-left p-4 text-white/60">Device</th>
                <th className="text-left p-4 text-white/60">Repair Type</th>
                <th className="text-left p-4 text-white/60">Date</th>
                <th className="text-left p-4 text-white/60">Slot no</th>
                <th className="text-left p-4 text-white/60">Start Time</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => (
                <tr key={idx} className="border-t border-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.01)]">
                  <td className="p-4" style={{ color: '#51A2FF' }}>{r.name}</td>
                  <td className="p-4">{r.phone}</td>
                  <td className="p-4">{r.mail}</td>
                  <td className="p-4">{r.device}</td>
                  <td className="p-4">{r.repair}</td>
                  <td className="p-4">{r.date}</td>
                  <td className="p-4">{r.slot}</td>
                  <td className="p-4">{r.start}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination (static) */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <button className="text-[#0F62FE]">◀ Previous</button>
          <div className="flex items-center gap-2">
            {[1,2,3,4,5,'...',11].map((p, i) => (
              <button key={i} className={`w-8 h-8 flex items-center justify-center rounded ${p===2 ? 'bg-[#cfe8ff] text-[#003a8c]' : 'text-[#0F62FE]'}`}>{p}</button>
            ))}
          </div>
          <button className="text-[#0F62FE]">Next ▶</button>
        </div>
      </div>
    </div>
  );
};

export default Appointments;
