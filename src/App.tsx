import React, { useState, useCallback, useEffect } from 'react';
import { User } from './types';
import Header from './components/Header';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import Modal from './components/Modal';
import Spinner from './components/Spinner';
import { PlusIcon } from './components/Icon';
import { supabase } from './lib/supabaseClient';

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // A check to ensure supabase client is initialized
  if (!supabase) {
    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
            <div className="p-8 text-center bg-slate-800 border border-red-700 text-red-300 rounded-lg shadow-2xl max-w-lg w-full">
                <h1 className="text-2xl font-bold text-red-400">Configuration Error</h1>
                <p className="mt-4 text-slate-300">Supabase URL or Key is missing.</p>
                <p className="mt-2 text-sm text-slate-400">Please make sure you have set <code className="bg-slate-700 text-amber-400 px-1 py-0.5 rounded">VITE_SUPABASE_URL</code> and <code className="bg-slate-700 text-amber-400 px-1 py-0.5 rounded">VITE_SUPABASE_ANON_KEY</code> in your environment variables.</p>
                 <p className="mt-4 text-xs text-slate-500">Follow the setup instructions in the README.md file.</p>
            </div>
        </div>
    );
  }

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching users:', error);
      setError('Failed to fetch users. Please try again.');
    } else {
      setUsers((data as User[]) || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleOpenAddModal = useCallback(() => {
    setEditingUser(null);
    setIsModalOpen(true);
  }, []);

  const handleOpenEditModal = useCallback((user: User) => {
    setEditingUser(user);
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setEditingUser(null);
  }, []);

  const handleSaveUser = useCallback(async (user: Omit<User, 'id' | 'created_at'> & { id?: number }): Promise<string | null> => {
    if (user.id) {
      // Update existing user
      const { data, error } = await supabase
        .from('users')
        .update({ name: user.name, age: user.age })
        .eq('id', user.id)
        .select()
        .single();
      
      if (error) {
        console.error('Error updating user:', error);
        return error.message || "An unknown error occurred while updating.";
      } else if (data) {
        setUsers(prevUsers => prevUsers.map(u => (u.id === data.id ? (data as User) : u)));
        handleCloseModal();
      }

    } else {
      // Add new user
      const { data, error } = await supabase
        .from('users')
        .insert({ name: user.name, age: user.age })
        .select()
        .single();
      
      if (error) {
         console.error('Error creating user:', error);
         return error.message || "An unknown error occurred while creating.";
      } else if (data){
        setUsers(prevUsers => [(data as User), ...prevUsers]);
        handleCloseModal();
      }
    }
    return null;
  }, [handleCloseModal]);

  const handleDeleteUser = useCallback(async (userId: number) => {
    const { error } = await supabase.from('users').delete().eq('id', userId);
    if (error) {
      console.error('Error deleting user:', error);
    } else {
      setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
    }
  }, []);

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex justify-center items-center py-16">
          <Spinner />
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center py-16 px-4 bg-red-900/30 border border-red-700 text-red-300 rounded-lg shadow-lg">
           <h3 className="text-xl font-semibold text-white">Something went wrong</h3>
           <p className="mt-2 text-red-400">{error}</p>
           <button onClick={fetchUsers} className="mt-4 px-4 py-2 bg-red-600 rounded-md hover:bg-red-700">Try Again</button>
        </div>
      );
    }
    
    if (users.length === 0) {
        return (
            <div className="text-center py-16 px-4 bg-slate-800 rounded-lg shadow-lg">
                <p className="text-slate-400 text-lg">No users found.</p>
                <button
                    onClick={handleOpenAddModal}
                    className="mt-4 inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg shadow-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 focus:ring-offset-slate-900 transition-all duration-200"
                >
                    <PlusIcon />
                    Add Your First User
                </button>
            </div>
        )
    }

    return <UserList users={users} onEdit={handleOpenEditModal} onDelete={handleDeleteUser} />
  }

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 font-sans">
      <div className="container mx-auto px-4 py-8">
        <Header onAddUser={handleOpenAddModal} />
        <main className="mt-8">
          {renderContent()}
        </main>
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <UserForm
          currentUser={editingUser}
          onSubmit={handleSaveUser}
          onCancel={handleCloseModal}
        />
      </Modal>
    </div>
  );
};

export default App;