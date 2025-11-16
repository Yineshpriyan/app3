
import React from 'react';
import { PlusIcon } from './Icon';

interface HeaderProps {
    onAddUser: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAddUser }) => {
    return (
        <header className="flex flex-col sm:flex-row justify-between items-center pb-6 border-b border-slate-700">
            <div>
                <h1 className="text-4xl font-bold text-white tracking-tight">User Management</h1>
                <p className="mt-1 text-slate-400">A simple interface to manage your users.</p>
            </div>
            <button
                onClick={onAddUser}
                className="mt-4 sm:mt-0 inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg shadow-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 focus:ring-offset-slate-900 transition-all duration-200"
            >
                <PlusIcon />
                Add New User
            </button>
        </header>
    );
};

export default Header;
