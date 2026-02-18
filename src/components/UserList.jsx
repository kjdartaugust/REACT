// components/UserList.js
import React, { useEffect, useState } from 'react';
import useUsersStore from '../Store/usersStore';
import useAuthStore from '../Store/authStore';

export default function UserList() {
  // Get stores
  const { users, fetchUsers, removeUser, editUser } = useUsersStore();
  const { currentUser } = useAuthStore();
  
  // Edit state
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');

  // Fetch users only if logged in
  useEffect(() => {
    if (currentUser) {
      fetchUsers();
    }
  }, [fetchUsers, currentUser]);

  // Check if user is logged in
  if (!currentUser) {
    return (
      <div className='bg-white border border-gray-300 rounded-lg p-6'>
        <h1 className='text-2xl font-bold mb-4'>Contact List</h1>
        <div className="bg-yellow-50 border border-yellow-200 rounded p-4">
          <p className="text-yellow-800">
            Please log in to view your contact list.
          </p>
        </div>
      </div>
    );
  }

  const handleEditClick = (user) => {
    setEditingId(user.id);
    setEditName(user.name);
    setEditEmail(user.email);
  };

  const handleSaveEdit = (userId) => {
    const updatedUser = {
      name: editName,
      email: editEmail,
    };
    editUser(userId, updatedUser);
    setEditingId(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  return (
    <div className='bg-white border border-gray-300 rounded-lg p-6'>
      <h1 className='text-2xl font-bold mb-6'>Your Contacts ({users.length})</h1>
      
      <div className='space-y-4'>
        {users.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No contacts yet. Add your first contact above!</p>
          </div>
        ) : (
          users.map((user) => (
            <div key={user.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
              
              {/* VIEW MODE */}
              {editingId !== user.id ? (
                <>
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="font-bold text-lg">{user.name}</h2>
                      <p className="text-gray-600">{user.email}</p>
                      {user.createdAt && (
                        <p className="text-sm text-gray-400 mt-1">
                          Added: {new Date(user.createdAt.seconds * 1000).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditClick(user)}
                        className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => removeUser(user.id)}
                        className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                /* EDIT MODE */
                <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                  <div className="mb-4">
                    <label className="block mb-1 font-medium">Name</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full border p-2 rounded"
                      placeholder="Contact name"
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label className="block mb-1 font-medium">Email</label>
                    <input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full border p-2 rounded"
                      placeholder="Contact email"
                    />
                  </div>
                  
                  <div className="flex justify-end space-x-2">
                    <button
                      onClick={handleCancelEdit}
                      className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleSaveEdit(user.id)}
                      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}