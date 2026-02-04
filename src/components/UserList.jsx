import React, { useEffect, useState } from 'react'
import useUsersStore from '../Store/usersStore'

export default function UserList() {
  const users = useUsersStore((state) => state.users);

  const fetchUsers = useUsersStore((state) => state.fetchUsers)

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const removeUser = useUsersStore((state) => state.removeUser);
  const editUser = useUsersStore((state) => state.editUser);
  
  // State for editing - stores which user is being edited
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');

  const handleEditClick = (user) => {
    setEditingId(user.id);
    setEditName(user.name);
    setEditEmail(user.email);
  };

  const handleSaveEdit = (userId) => {
    const updatedUser = {
      id: userId,
      name: editName,
      email: editEmail,
    };
    editUser(userId, updatedUser);
    setEditingId(null); // Close edit mode
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  return (
    <div className='bg-orange-500 border p-10'>
      <h1 className='bg-red-500 border p-10 mb-2 font-extrabold block'>
        List of bad Players
      </h1>
      
      <div className='bg-gray-500'>
        {users.length === 0 ? (
          <p className="text-white p-4">No users yet</p>
        ) : (
          users.map((user) => (
            <div key={user.id} className="border p-4 mb-2 bg-white relative">
              
              {/* VIEW MODE (default) */}
              {editingId !== user.id ? (
                <>
                  <div>
                    <h1 className="font-bold">Name: {user.name}</h1>
                    <p className="text-gray-600">Email: {user.email}</p>
                  </div>
                  
                  <div className="mt-2 space-x-2">
                    <button
                      onClick={() => handleEditClick(user)}
                      className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => removeUser(user.id)}
                      className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </>
              ) : (
                /* EDIT MODE */
                <div className="bg-yellow-50 p-4 rounded border">
                  <div className="mb-4">
                    <label className="block mb-1 font-medium">Name</label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full border p-2 rounded"
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label className="block mb-1 font-medium">Email</label>
                    <input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                      className="w-full border p-2 rounded"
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
                      Save
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}