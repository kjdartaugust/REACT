// App.js
import AuthComponent from './components/AuthComponent';
import UserForm from './components/UserForm';
import UserList from './components/UserList';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Auth Component - shows at top */}
      <AuthComponent />
      
      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-4 md:p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Contact Manager
          </h1>
          <p className="text-gray-600">
            Manage your contacts securely with Firebase authentication
          </p>
        </div>
        
        {/* Contact Form */}
        <div className="mb-8">
          <UserForm />
        </div>
        
        {/* Contact List */}
        <div>
          <UserList />
        </div>
      </main>
      
      {/* Footer */}
      <footer className="max-w-4xl mx-auto p-4 mt-8 text-center text-gray-500 text-sm border-t">
        <p>Contact Manager App • Built with React, Firebase & Zustand</p>
      </footer>
    </div>
  );
}