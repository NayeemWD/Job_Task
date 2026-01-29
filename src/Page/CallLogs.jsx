import React from 'react';
import { FiPhone } from 'react-icons/fi';

const calls = [
    { id: 1, number: '+1 (555) 345-6789', time: '2025-12-16 • 09:42 AM', duration: '5:23', tag: 'Screen', status: 'AI Resolved' },
    { id: 2, number: '+1 (555) 345-6789', time: '2025-12-16 • 09:42 AM', duration: '5:23', tag: 'Software', status: 'Warm Transfer' },
    { id: 3, number: '+1 (555) 345-6789', time: '2025-12-16 • 09:42 AM', duration: '5:23', tag: 'Appointment', status: 'Appointment' },
    { id: 4, number: '+1 (555) 345-6789', time: '2025-12-16 • 09:42 AM', duration: '0:20', tag: 'Unknown', status: 'Dropped' },
    { id: 5, number: '+1 (555) 345-6789', time: '2025-12-16 • 09:42 AM', duration: '5:23', tag: 'Screen', status: 'AI Resolved' },
];

const transcript = [
    { speaker: 'AI Assistant', text: 'Thank you for calling UBreakFix! How can I help you today?', color: 'text-emerald-400' },
    { speaker: 'Customer', text: "Hi, my iPhone 13 screen is cracked. How much would it cost to repair?", color: 'text-white' },
    { speaker: 'AI Assistant', text: 'I can help you with that! For an iPhone 13 screen repair, our price is $199. This includes parts, labor, and comes with a 90-day warranty.', color: 'text-emerald-400' },
    { speaker: 'Customer', text: 'Yes, please! When are you available?', color: 'text-white' },
];

const badgeColor = (status) => {
    if (status.includes('AI')) return 'badge badge-success';
    if (status.includes('Warm')) return 'badge badge-warning';
    if (status.includes('Dropped')) return 'badge badge-error';
    return 'badge badge-info';
};

const CallLogs = () => {
    return (
        <div className="min-h-[80vh] p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
                <input className="input input-bordered w-1/2" placeholder="Search by phone number, issue type..." />
                <div className="flex gap-3">
                    <select className="select select-bordered">
                        <option>All Type</option>
                    </select>
                    <select className="select select-bordered">
                        <option>All Issues</option>
                    </select>
                    <select className="select select-bordered">
                        <option>Today</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left: Call List */}
                <div className="card bg-[#0b1724] rounded-lg p-4">
                    <h2 className="text-lg font-semibold text-white mb-4">Call List</h2>
                    <div className="space-y-3">
                        {calls.map((c) => (
                            <div key={c.id} className="flex items-center justify-between gap-4 p-3 rounded-md bg-[rgba(255,255,255,0.02)]">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-gradient-to-tr from-[#2B7FFF] to-[#00B8DB] rounded-lg flex items-center justify-center text-white">
                                        <FiPhone />
                                    </div>
                                    <div>
                                        <div className="text-white font-medium">{c.number}</div>
                                        <div className="text-xs text-white/40 mt-1">{c.time}</div>
                                        <div className="text-xs text-white/40 mt-1 flex items-center gap-2">
                                            <span className="text-xs">{c.duration}</span>
                                            <span className="badge badge-outline">{c.tag}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col items-end gap-2">
                                    <div className={badgeColor(c.status)}>{c.status}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Call Details */}
                <div className="card bg-[#0b1724] rounded-lg p-4">
                    <h2 className="text-lg font-semibold text-white mb-4">Call Details</h2>

                    <div className="grid grid-cols-2 gap-4 text-sm text-white/80 mb-4">
                        <div>
                            <div className="text-xs text-white/50">Phone Number</div>
                            <div className="font-medium">+1 (555) 123-4567</div>
                        </div>
                        <div>
                            <div className="text-xs text-white/50">Duration</div>
                            <div className="font-medium">4:32</div>
                        </div>
                        <div>
                            <div className="text-xs text-white/50">Date & Time</div>
                            <div className="font-medium">2025-12-16 10:45 AM</div>
                        </div>
                        <div>
                            <div className="text-xs text-white/50">Issue Type</div>
                            <div className="font-medium">Screen</div>
                        </div>
                    </div>

                    <div className="mb-4">
                        <div className="badge badge-success">AI Resolved</div>
                        <div className="mt-3 text-sm text-white/80">Outcome</div>
                        <div className="font-medium">Quote provided</div>
                    </div>

                    <button className="btn btn-primary w-full mb-4">Play Audio Recording</button>

                    <div className="divider my-2" />

                    <div>
                        <h3 className="text-md font-semibold text-white mb-3">Conversation Transcript</h3>
                        <div className="space-y-3 max-h-64 overflow-auto pr-2">
                            {transcript.map((t, i) => (
                                <div key={i}>
                                    <div className={`${t.color} font-semibold`}>{t.speaker}:</div>
                                    <div className="text-white/80">{t.text}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CallLogs;