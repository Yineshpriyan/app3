
import React from 'react';
import { User } from '../types';
import { EditIcon, TrashIcon, UserIcon } from './Icon';

interface UserListProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (userId: number) => void;
}

const UserList: React.FC<UserListProps> = ({ users, onEdit, onDelete }) => {
  if (users.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {users.map(user => (
        <div key={user.id} className="bg-slate-800 rounded-lg shadow-lg p-5 flex flex-col justify-between transition-transform duration-300 hover:transform hover:-translate-y-1 hover:shadow-primary-700/20">
          <div className="flex items-start gap-4">
             <div className="bg-slate-700 p-3 rounded-full">
                <UserIcon className="w-6 h-6 text-primary-400" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">{user.name}</h3>
              <p className="text-slate-400">{user.age} years old</p>
            </div>
          </div>
          <div className="mt-6 flex justify-end items-center gap-3">
            <button
              onClick={() => onEdit(user)}
              className="p-2 text-slate-400 hover:text-primary-400 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 focus:ring-offset-slate-800 transition-colors"
              aria-label={`Edit ${user.name}`}
            >
              <EditIcon />
            </button>
            <button
              onClick={() => onDelete(user.id)}
              className="p-2 text-slate-400 hover:text-red-500 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 focus:ring-offset-slate-800 transition-colors"
              aria-label={`Delete ${user.name}`}
            >
              <TrashIcon />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserList;
