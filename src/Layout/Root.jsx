import React from 'react';
import { Outlet } from 'react-router';
import Dashboard from './Navber';
import Topbar from './Topbar';

const Root = () => {
    return (
        <div className="app-root">
            <Dashboard />
            <main className="content-with-sidebar p-0">
                <Topbar />
                <Outlet />
            </main>
        </div>
    );
};

export default Root;