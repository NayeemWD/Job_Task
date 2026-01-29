import React, { useState } from 'react';
import { Outlet } from 'react-router';
import Navber from './Navber';
import Topbar from './Topbar';

const Root = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="app-root">
            <Navber isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
            <main className="lg:ml-64 p-0">
                <Topbar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
                <Outlet />
            </main>
        </div>
    );
};

export default Root;