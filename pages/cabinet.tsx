import type { NextPage } from 'next';
import { useAuth0 } from '@auth0/auth0-react';
import { BaseLayout } from '@components/layouts';
import { LoginButton, LogoutButton, UserProfile } from '@components/auth';

const Cabinet: NextPage = () => {
  const { isAuthenticated, isLoading } = useAuth0();

  if (isLoading) {
    return (
      <BaseLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        </div>
      </BaseLayout>
    );
  }

  if (!isAuthenticated) {
    return (
      <BaseLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="max-w-md w-full space-y-8 text-center">
            <div>
              <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
                Access Restricted
              </h2>
              <p className="mt-2 text-sm text-gray-600">
                Please log in to access your cabinet
              </p>
            </div>
            <div className="mt-8 space-y-6">
              <LoginButton />
            </div>
          </div>
        </div>
      </BaseLayout>
    );
  }

  return (
    <BaseLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold text-gray-900">My Cabinet</h1>
              <LogoutButton />
            </div>
            
            <div className="border-t border-gray-200 pt-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Profile Information</h2>
              <UserProfile />
            </div>

            <div className="mt-8 border-t border-gray-200 pt-6">
              <h2 className="text-lg font-medium text-gray-900 mb-4">Protected Content</h2>
              <div className="bg-indigo-50 p-4 rounded-md">
                <p className="text-sm text-indigo-700">
                  This is your private cabinet area. You can add any protected content here
                  such as documents, settings, or personalized information.
                </p>
              </div>
            </div>

            {/* Add your cabinet features here */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Documents</h3>
                <p className="text-sm text-gray-600">Access your private documents</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Settings</h3>
                <p className="text-sm text-gray-600">Manage your preferences</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Activity</h3>
                <p className="text-sm text-gray-600">View your recent activity</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
};

export default Cabinet;
