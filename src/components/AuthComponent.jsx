// components/AuthComponent.js
import { useState, useEffect } from 'react';
import useAuthStore from '../Store/authStore';

export default function AuthComponent() {
  // Get auth state and functions from store
  const { currentUser, loading, signIn, signUp, signOut, initializeAuth } = useAuthStore();
  
  // Local form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [authError, setAuthError] = useState('');

  // Initialize auth listener on component mount
  useEffect(() => {
    const unsubscribe = initializeAuth();
    return unsubscribe; // Cleanup on unmount
  }, [initializeAuth]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError(''); // Clear previous errors
    
    // Call either signUp or signIn based on mode
    const result = isSignUp 
        ? await signUp(email, password)
        : await signIn(email, password);
    
    if (!result.success) {
      setAuthError(result.error); // Show error if failed
    } else {
      // Clear form on success
      setEmail('');
      setPassword('');
    }
  };

  // Show loading while checking auth state
  if (loading) {
    return (
      <div className="bg-gray-100 p-4 border-b">
        <div className="max-w-4xl mx-auto">
          <p>Checking authentication...</p>
        </div>
      </div>
    );
  }

  // LOGGED IN STATE: Show welcome message + logout button
  if (currentUser) {
    return (
      <div className="bg-green-50 p-4 border-b border-green-200">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <span className="font-medium text-green-800">Welcome, </span>
            <span className="text-green-600">{currentUser.email}</span>
          </div>
          <button
            onClick={signOut}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  // LOGGED OUT STATE: Show login/signup form
  return (
    <div className="bg-blue-50 p-4 border-b border-blue-200">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-lg font-medium text-blue-800 mb-3">
          {isSignUp ? 'Create Account' : 'Login to Your Account'}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-2 rounded"
              placeholder="Email address"
              required
            />
          </div>
          
          <div>
           <input
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="w-full border p-2 rounded"
  placeholder="Password"
  autoComplete="current-password" // ADD THIS
  required
/>
          </div>
          
          {/* Error Message */}
          {authError && (
            <div className="text-red-600 text-sm p-2 bg-red-50 rounded">
              Error: {authError}
            </div>
          )}
          
          <div className="flex gap-3">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 flex-1"
            >
              {isSignUp ? 'Sign Up' : 'Login'}
            </button>
            
            <button
              type="button"
              onClick={() => {
                setIsSignUp(!isSignUp);
                setAuthError('');
              }}
              className="px-4 py-2 border border-blue-500 text-blue-500 rounded hover:bg-blue-50"
            >
              {isSignUp ? 'Switch to Login' : 'Create Account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}