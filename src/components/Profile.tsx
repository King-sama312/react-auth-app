import { useAuth } from '../context/AuthContext';
import { User, LogOut, Loader2, Shield, Mail, UserCircle } from 'lucide-react';

export default function Profile() {
  const { user, logout, loading } = useAuth();

  if (!user) return null;

  return (
   <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 flex items-center justify-center px-4  ">
     <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-purple-100 rounded-full">
          <User className="w-8 h-8 text-purple-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Your Profile</h2>
      </div>

      <div className="space-y-4">
        {/* Username */}
        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
          <UserCircle className="w-5 h-5 text-gray-500" />
          <div>
            <p className="text-xs text-gray-500 uppercase">Username</p>
            <p className="font-medium text-gray-800">{user.username}</p>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
          <Mail className="w-5 h-5 text-gray-500" />
          <div>
            <p className="text-xs text-gray-500 uppercase">Email</p>
            <p className="font-medium text-gray-800">{user.email}</p>
          </div>
        </div>

        {/* Role */}
        <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
          <Shield className="w-5 h-5 text-gray-500" />
          <div>
            <p className="text-xs text-gray-500 uppercase">Role</p>
            <p className="font-medium text-gray-800">{user.role}</p>
          </div>
        </div>
      </div>

      <button
        onClick={logout}
        disabled={loading}
        className="w-full mt-6 flex items-center justify-center gap-2 bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-700 disabled:bg-red-400 transition"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Logging out...
          </>
        ) : (
          <>
            <LogOut className="w-5 h-5" />
            Log Out
          </>
        )}
      </button>
    </div>
   </div>
  );
}