import { FunctionComponent, useState, useEffect } from 'react';
import { FiFileText, FiTrash2, FiEdit, FiEye } from 'react-icons/fi';
import Link from 'next/link';
import type { IconType } from 'react-icons';

interface ContentItem {
  slug: string;
  title: string;
  date: string;
  description: string;
}

interface ContentListProps {
  type: 'blog' | 'portfolio';
  items: ContentItem[];
  onDelete?: (slug: string) => void;
}

const ContentList: FunctionComponent<ContentListProps> = ({ type, items, onDelete }) => {
  const [localItems, setLocalItems] = useState<ContentItem[]>(items);

  useEffect(() => {
    setLocalItems(items);
  }, [items]);

  const handleDelete = async (slug: string) => {
    if (!confirm(`Are you sure you want to delete this ${type}?`)) {
      return;
    }

    try {
      const response = await fetch('http://localhost:3001/api/delete-content', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ slug, type }),
      });

      if (response.ok) {
        setLocalItems(localItems.filter(item => item.slug !== slug));
        if (onDelete) onDelete(slug);
      } else {
        alert('Failed to delete content');
      }
    } catch (error) {
      alert('Network error. Please try again.');
    }
  };

  if (localItems.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow text-center">
        {FiFileText({ className: 'mx-auto text-gray-400 text-4xl mb-2' })}
        <p className="text-gray-500">
          No {type === 'blog' ? 'blogs' : 'portfolio items'} yet.
        </p>
        <p className="text-sm text-gray-400 mt-1">
          Upload your first markdown file above.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">
          {type === 'blog' ? 'Blog Articles' : 'Portfolio Items'} ({localItems.length})
        </h3>
      </div>
      
      <div className="divide-y divide-gray-200">
        {localItems.map((item) => (
          <div
            key={item.slug}
            className="px-6 py-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  {FiFileText({ className: 'text-indigo-600 flex-shrink-0' })}
                  <h4 className="text-sm font-medium text-gray-900 truncate">
                    {item.title}
                  </h4>
                </div>
                <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                  {item.description}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  {new Date(item.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <Link
                  href={`/${type === 'blog' ? 'blogs' : 'portfolios'}/${item.slug}`}
                  className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"
                  title="View"
                >
                  {FiEye({})}
                </Link>
                <button
                  onClick={() => handleDelete(item.slug)}
                  className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                  title="Delete"
                >
                  {FiTrash2({})}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentList;
