import React from "react";
import { IoCallOutline } from "react-icons/io5";
import { RiRobot2Line } from "react-icons/ri";
import { FaArrowRightArrowLeft } from "react-icons/fa6";
import { SlCalender } from "react-icons/sl";
import { CiCircleRemove } from "react-icons/ci";
import { IoMdTime } from "react-icons/io";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", calls: 45 },
  { day: "Tue", calls: 60 },
  { day: "Wed", calls: 55 },
  { day: "Thu", calls: 70 },
  { day: "Fri", calls: 85 },
  { day: "Sat", calls: 95 },
  { day: "Sun", calls: 60 },
];

const Dashboard = () => {
  return (
    <>
    <div className=" bg-linear-to-br from-[#020618] via-[#162456] to-[#0f172b] h-screen">
            <div className="p-4 md:p-6 " >
        {/* 3 columns x 2 rows grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-[#1e293b] rounded-lg p-4 shadow-lg flex justify-between items-center ">
            <div>
              <p className="card-title text-xs uppercase text-white/60 tracking-wider">
                Total Calls Today
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                127
              </h1>
              <p className="text-sm mt-2 text-emerald-400">+12%</p>
            </div>
            <div className="relative z-10 mb-12">
              <div className="  bg-linear-to-t from-[#2B7FFF] to-[#00B8DB] p-3 rounded-lg text-white">
                <IoCallOutline />
              </div>
            </div>
          </div>

          <div className="bg-[#1e293b] rounded-lg p-4 shadow-lg flex justify-between items-center ">
            <div>
              <p className="card-title text-xs uppercase text-white/60 tracking-wider">
                AI-Handled Calls
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                98
              </h1>
              <p className="text-sm mt-2 text-emerald-400">+77%</p>
            </div>
            <div className="relative z-10 mb-12">
              <div className="  bg-linear-to-t from-[#AD46FF] to-[#F6339A] p-3 rounded-lg text-white">
                <RiRobot2Line />
              </div>
            </div>
          </div>

          <div className="bg-[#1e293b] rounded-lg p-4 shadow-lg flex justify-between items-center ">
            <div>
              <p className="card-title text-xs uppercase text-white/60 tracking-wider">
                Warm Transfer
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                23
              </h1>
              <p className="text-sm mt-2 text-emerald-400">+18%</p>
            </div>
            <div className="relative z-10 mb-12">
              <div className="  bg-linear-to-t from-[#FF6900] to-[#FB2C36] p-3 rounded-lg text-white">
                <FaArrowRightArrowLeft />
              </div>
            </div>
          </div>

          <div className="bg-[#1e293b] rounded-lg p-4 shadow-lg flex justify-between items-center ">
            <div>
              <p className="card-title text-xs uppercase text-white/60 tracking-wider">
                Appointments Booked
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                34
              </h1>
              <p className="text-sm mt-2 text-emerald-400">+8%</p>
            </div>
            <div className="relative z-10 mb-12">
              <div className="  bg-linear-to-t from-[#00C950] to-[#00BC7D] p-3 rounded-lg text-white">
                <SlCalender />
              </div>
            </div>
          </div>

          <div className="bg-[#1e293b] rounded-lg p-4 shadow-lg flex justify-between items-center ">
            <div>
              <p className="card-title text-xs uppercase text-white/60 tracking-wider">
                Missed/Failed Calls
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                6
              </h1>
              <p className="text-sm mt-2 text-red-500">-6%</p>
            </div>
            <div className="relative z-10 mb-12">
              <div className="  bg-linear-to-t from-[#FB2C36] to-[#FF2056] p-3 rounded-lg text-white">
                <CiCircleRemove />
              </div>
            </div>
          </div>

          <div className="bg-[#1e293b] rounded-lg p-4 shadow-lg flex justify-between items-center ">
            <div>
              <p className="card-title text-xs uppercase text-white/60 tracking-wider">
                Avg Call Duration
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                3:42
              </h1>
              <p className="text-sm mt-2 text-emerald-400">+15%</p>
            </div>
            <div className="relative z-10 mb-12">
              <div className="  bg-linear-to-t from-[#615FFF] to-[#2B7FFF] p-3 rounded-lg text-white">
                <IoMdTime />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="card bg-base-100 ml-6 p-5">
          <div className="flex justify-between">
            <h2 className="text-lg font-semibold mb-4">
              Call Trends - This Week
              <p className="text-sm text-[#90A1B9]">Total: 472 calls</p>
            </h2>
            <select className="select select-bordered rounded-md w-28">
              <option>This Week</option>
            </select>
          </div>

          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={data}>
              <defs className="">
                <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="20%" stopColor="#3b82f6" stopOpacity={0.8} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.1} />
                </linearGradient>
              </defs>

              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip
                contentStyle={{ backgroundColor: "#1e29b" }}
                labelStyle={{ color: "#94a3b8" }}
              />
              <Area
                type="monotone"
                dataKey="calls"
                stroke="#3b82f6"
                fill="url(#colorCalls)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity & Top Repair Requests */}
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="card bg-[#0b1724] rounded-lg p-5">
            <div className="card-body p-0">
              <h3 className="text-lg font-semibold text-white mb-4">
                Recent Activity
              </h3>
              <div className="space-y-3">
                {[
                  {
                    text: "All booked appointment for iPhone 13 screen repair",
                    time: "2 min ago",
                    color: "bg-emerald-400",
                  },
                  {
                    text: "Warm transfer to technician - Software issue",
                    time: "5 min ago",
                    color: "bg-amber-400",
                  },
                  {
                    text: "Quote provided for iPad battery replacement",
                    time: "8 min ago",
                    color: "bg-emerald-400",
                  },
                  {
                    text: "Call dropped after 12 seconds",
                    time: "15 min ago",
                    color: "bg-rose-400",
                  },
                ].map((a, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-[rgba(255,255,255,0.02)] p-3 rounded-md"
                  >
                    <span className={`w-3 h-3 rounded-full ${a.color}`} />
                    <div className="flex-1">
                      <div className="text-sm text-white/90">{a.text}</div>
                      <div className="text-xs text-white/40 mt-1">{a.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top Repair Requests */}
          <div className="card bg-[#0b1724] rounded-lg p-5">
            <div className="card-body p-0">
              <h3 className="text-lg font-semibold text-white mb-4">
                Top Repair Requests
              </h3>
              <div className="space-y-4">
                {[
                  { label: "Screen Repair", requests: 156 },
                  { label: "Battery Replacement", requests: 89 },
                  { label: "Back Glass Repair", requests: 67 },
                  { label: "Software Issues", requests: 45 },
                ].map((r, idx, arr) => {
                  const max = Math.max(...arr.map((x) => x.requests));
                  const pct = Math.round((r.requests / max) * 100);
                  return (
                    <div key={idx}>
                      <div className="flex items-center justify-between text-sm text-white/80 mb-2">
                        <div>{r.label}</div>
                        <div className="text-xs text-white/40">
                          {r.requests} requests
                        </div>
                      </div>
                      <div className="w-full bg-[rgba(255,255,255,0.04)] rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-[#2B7FFF] to-[#00B8DB] h-2 rounded-full"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    </>
  );
};

export default Dashboard;
