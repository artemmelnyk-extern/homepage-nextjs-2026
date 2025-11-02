import type { GetStaticProps, NextPage } from 'next';
import { useAuth0 } from '@auth0/auth0-react';
import { BaseLayout } from '@components/layouts';
import { LoginButton, LogoutButton, UserProfile } from '@components/auth';
import { ContentUploader, ContentList } from '@components/cabinet';
import { getBlogs } from '@lib/blogs';
import { getPortfolios } from '@lib/portfolios';
import { Blog } from '@interfaces/Blog';
import { Portfolio } from '@interfaces/Portfolio';
import { useState } from 'react';

interface Props {
  blogs: Blog[];
  portfolios: Portfolio[];
}

const Cabinet: NextPage<Props> = ({ blogs: initialBlogs, portfolios: initialPortfolios }) => {
  const { isAuthenticated, isLoading } = useAuth0();
  const [activeTab, setActiveTab] = useState<'blogs' | 'portfolios'>('blogs');
  const [blogs] = useState(initialBlogs);
  const [portfolios] = useState(initialPortfolios);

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
              <h2 className="text-lg font-medium text-gray-900 mb-4">Content Management</h2>
              
              {/* Tabs */}
              <div className="border-b border-gray-200 mb-6">
                <nav className="-mb-px flex space-x-8">
                  <button
                    onClick={() => setActiveTab('blogs')}
                    className={`${
                      activeTab === 'blogs'
                        ? 'border-indigo-500 text-indigo-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
                  >
                    Blogs ({blogs.length})
                  </button>
                  <button
                    onClick={() => setActiveTab('portfolios')}
                    className={`${
                      activeTab === 'portfolios'
                        ? 'border-indigo-500 text-indigo-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
                  >
                    Portfolios ({portfolios.length})
                  </button>
                </nav>
              </div>

              {/* Content Area */}
              <div className="space-y-6">
                {/* Upload Section */}
                <ContentUploader type={activeTab === 'blogs' ? 'blog' : 'portfolio'} />

                {/* Content List */}
                {activeTab === 'blogs' ? (
                  <ContentList type="blog" items={blogs} />
                ) : (
                  <ContentList type="portfolio" items={portfolios} />
                )}
              </div>

              {/* Instructions */}
              <div className="mt-6 bg-yellow-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-yellow-800 mb-2">
                  📝 How to use Content Management:
                </h3>
                <ol className="text-xs text-yellow-700 space-y-1 list-decimal list-inside">
                  <li>Create a markdown (.md) file with frontmatter</li>
                  <li>Upload it using the form above</li>
                  <li>The file will be saved to <code className="bg-yellow-100 px-1 rounded">content/{activeTab === 'blogs' ? 'blogs' : 'portfolios'}/</code></li>
                  <li>Rebuild your site: <code className="bg-yellow-100 px-1 rounded">npm run build</code></li>
                  <li>Deploy using: <code className="bg-yellow-100 px-1 rounded">./depp.sh</code></li>
                </ol>
                <p className="text-xs text-yellow-600 mt-2">
                  ⚠️ Note: This feature requires running the upload server locally with <code className="bg-yellow-100 px-1 rounded">node scripts/upload-server.js</code>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
};

export const getStaticProps: GetStaticProps = () => {
  const blogs = getBlogs();
  const portfolios = getPortfolios();

  return {
    props: {
      blogs,
      portfolios,
    },
  };
};

export default Cabinet;
