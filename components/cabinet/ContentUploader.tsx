import { FunctionComponent, useState, ChangeEvent } from 'react';
import { FiUpload, FiFile, FiCheck, FiX } from 'react-icons/fi';
import type { IconType } from 'react-icons';

interface UploadResult {
  success: boolean;
  message: string;
  filename?: string;
}

interface ContentUploaderProps {
  type: 'blog' | 'portfolio';
}

const ContentUploader: FunctionComponent<ContentUploaderProps> = ({ type }) => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState<UploadResult | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.name.endsWith('.md')) {
      setFile(selectedFile);
      setResult(null);
    } else {
      alert('Please select a Markdown (.md) file');
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', type);

      const response = await fetch('http://localhost:3001/api/upload-content', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setResult({
          success: true,
          message: `${type === 'blog' ? 'Blog' : 'Portfolio'} uploaded successfully!`,
          filename: data.filename,
        });
        setFile(null);
      } else {
        setResult({
          success: false,
          message: data.error || 'Upload failed',
        });
      }
    } catch (error) {
      setResult({
        success: false,
        message: 'Network error. Please try again.',
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        Upload {type === 'blog' ? 'Blog Article' : 'Portfolio Item'}
      </h3>

      <div className="space-y-4">
        {/* File Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Markdown File (.md)
          </label>
          <div className="flex items-center space-x-4">
            <label className="flex-1 flex items-center justify-center px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-indigo-500 transition-colors">
              {FiUpload({ className: 'mr-2' })}
              <span className="text-sm text-gray-600">
                {file ? file.name : 'Choose file...'}
              </span>
              <input
                type="file"
                accept=".md"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* File Preview */}
        {file && (
          <div className="flex items-center space-x-2 text-sm text-gray-600 bg-gray-50 p-3 rounded">
            {FiFile({ className: 'text-indigo-600' })}
            <span className="flex-1">{file.name}</span>
            <span className="text-xs text-gray-500">
              {(file.size / 1024).toFixed(2)} KB
            </span>
          </div>
        )}

        {/* Upload Button */}
        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className={`w-full px-4 py-2 text-white rounded-lg transition-colors ${
            !file || uploading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
        >
          {uploading ? 'Uploading...' : 'Upload'}
        </button>

        {/* Result Message */}
        {result && (
          <div
            className={`flex items-center space-x-2 p-3 rounded ${
              result.success
                ? 'bg-green-50 text-green-800'
                : 'bg-red-50 text-red-800'
            }`}
          >
            {result.success
              ? FiCheck({ className: 'text-green-600' })
              : FiX({ className: 'text-red-600' })
            }
            <span className="text-sm">{result.message}</span>
          </div>
        )}

        {/* Instructions */}
        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="text-sm font-medium text-blue-900 mb-2">
            Markdown File Requirements:
          </h4>
          <ul className="text-xs text-blue-800 space-y-1">
            <li>• File must have .md extension</li>
            <li>• Include frontmatter with title, date, description</li>
            <li>
              • Example format:
              <pre className="mt-2 bg-blue-100 p-2 rounded text-xs">
{`---
title: "Your Title"
date: "2025-11-03"
description: "Brief description"
---

Your content here...`}
              </pre>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ContentUploader;
