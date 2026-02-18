// components/UserForm.js
import { useState } from 'react';
import useUsersStore from '../Store/usersStore';
import useAuthStore from '../Store/authStore';

export default function UserForm() {
  // Get stores
  const { addNewUser } = useUsersStore();
  const { currentUser } = useAuthStore();
  
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // Check if user is logged in
  if (!currentUser) {
    return (
      <div className="mb-8 p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
        <h2 className="text-xl font-bold mb-2 text-yellow-800">Add New Contact</h2>
        <p className="text-yellow-700">
          Please log in to add contacts to your list.
        </p>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.length > 0 && email.length > 0) {
      const newUser = {
        name: name,
        email: email,
        createdAt: new Date(),
        ownerId: currentUser.uid // Track who created this
      };

      addNewUser(newUser);
      setName("");
      setEmail("");
    }
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold mb-4">Add New Contact</h2>
      <form onSubmit={handleSubmit} className='flex flex-col space-y-4 bg-white p-6 rounded-lg shadow'>
        <div>
          <label className='block mb-1 font-medium'>Full Name</label>
          <input 
            className='border p-3 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500' 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            type="text" 
            placeholder='Enter full name' 
            required
          />
        </div>

        <div>
          <label className='block mb-1 font-medium'>Email</label>
          <input 
            className='border p-3 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-500' 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            type='email' 
            placeholder='Enter email address' 
            required
          />
        </div>

        <button 
          className='bg-blue-500 text-white p-3 rounded hover:bg-blue-600 transition duration-200 font-medium mt-2' 
          type="submit"
        >
          Add Contact
        </button>
      </form>
    </div>
  );
}