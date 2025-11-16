import React, { useState, useEffect } from 'react';
import { User } from '../types';

interface UserFormProps {
  currentUser: User | null;
  onSubmit: (user: Omit<User, 'id' | 'created_at'> & { id?: number }) => Promise<string | null>;
  onCancel: () => void;
}

const UserForm: React.FC<UserFormProps> = ({ currentUser, onSubmit, onCancel }) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [clientError, setClientError] = useState('');
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setAge(currentUser.age);
    } else {
      setName('');
      setAge('');
    }
    setClientError('');
    setServerError('');
  }, [currentUser]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || age === '') {
      setClientError('Both name and age are required.');
      return;
    }
    if (Number(age) <= 0) {
      setClientError('Age must be a positive number.');
      return;
    }
    
    setClientError('');
    setServerError('');
    setIsSubmitting(true);

    const error = await onSubmit({
      id: currentUser?.id,
      name: name.trim(),
      age: Number(age),
    });

    setIsSubmitting(false);

    if (error) {
      setServerError(error);
    }
  };

  const displayError = clientError || serverError;

  return (
    <form onSubmit={handleSubmit} className="p-1">
      <h2 className="text-2xl font-bold mb-6 text-white">{currentUser ? 'Edit User' : 'Add New User'}</h2>
      {displayError && <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg mb-4 text-sm">{displayError}</div>}
      <div className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
            placeholder="e.g. John Doe"
            disabled={isSubmitting}
          />
        </div>
        <div>
          <label htmlFor="age" className="block text-sm font-medium text-slate-300 mb-2">
            Age
          </label>
          <input
            type="number"
            id="age"
            value={age}
            onChange={(e) => setAge(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
            placeholder="e.g. 30"
            disabled={isSubmitting}
          />
        </div>
      </div>
      <div className="mt-8 flex justify-end gap-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 bg-slate-600 text-white font-semibold rounded-lg hover:bg-slate-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 focus:ring-offset-slate-800 transition-all disabled:opacity-50"
          disabled={isSubmitting}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-6 py-2 bg-primary-600 text-white font-semibold rounded-lg shadow-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 focus:ring-offset-slate-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  );
};

export default UserForm;
