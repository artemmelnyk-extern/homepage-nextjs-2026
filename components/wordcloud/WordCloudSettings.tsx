import { FunctionComponent, useState, useEffect } from 'react';
import { getWordCloudConfig, setWordCloudConfig, type WordCloudConfig } from '@lib/client/wordCloudConfig';

const WordCloudSettings: FunctionComponent = () => {
  const [config, setConfig] = useState<WordCloudConfig>({ ease: 0.05, driftEnabled: false, driftStrength: 0.5, shuffleInterval: 7 });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setConfig(getWordCloudConfig());
    
    const handleKeyPress = (e: KeyboardEvent) => {
      // Ctrl+Shift+P or Cmd+Shift+P
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'P') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const handleUpdate = (updates: Partial<WordCloudConfig>) => {
    const newConfig = { ...config, ...updates };
    setConfig(newConfig);
    setWordCloudConfig(newConfig);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={() => setIsOpen(false)}
    >
      <div 
        className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">Word Cloud Settings</h2>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          {/* Ease */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Smoothness (Ease)
            </label>
            <input
              type="range"
              min="0.01"
              max="0.2"
              step="0.01"
              value={config.ease}
              onChange={(e) => handleUpdate({ ease: parseFloat(e.target.value) })}
              className="w-full"
            />
            <div className="text-xs text-gray-500 mt-1">
              {config.ease.toFixed(2)} (lower = slower, smoother)
            </div>
          </div>

          {/* Drift Toggle */}
          <div>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={config.driftEnabled}
                onChange={(e) => handleUpdate({ driftEnabled: e.target.checked })}
                className="rounded"
              />
              <span className="text-sm font-medium text-gray-700">Enable Drift</span>
            </label>
          </div>

          {/* Drift Strength */}
          {config.driftEnabled && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Drift Strength
              </label>
              <input
                type="range"
                min="0.1"
                max="3"
                step="0.1"
                value={config.driftStrength}
                onChange={(e) => handleUpdate({ driftStrength: parseFloat(e.target.value) })}
                className="w-full"
              />
              <div className="text-xs text-gray-500 mt-1">
                {config.driftStrength.toFixed(1)}
              </div>
            </div>
          )}

          {/* Shuffle Interval */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Shuffle Interval (seconds)
            </label>
            <input
              type="range"
              min="0"
              max="30"
              step="1"
              value={config.shuffleInterval}
              onChange={(e) => handleUpdate({ shuffleInterval: parseFloat(e.target.value) })}
              className="w-full"
            />
            <div className="text-xs text-gray-500 mt-1">
              {config.shuffleInterval === 0 ? 'Off' : `${config.shuffleInterval}s`}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end space-x-2">
          <button
            onClick={() => {
              const defaults = { ease: 0.05, driftEnabled: false, driftStrength: 0.5, shuffleInterval: 7 };
              setConfig(defaults);
              setWordCloudConfig(defaults);
            }}
            className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
          >
            Reset
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Done
          </button>
        </div>

        <div className="mt-4 text-xs text-gray-500">
          Press Ctrl+Shift+P (or Cmd+Shift+P) to toggle this menu
        </div>
      </div>
    </div>
  );
};

export default WordCloudSettings;
