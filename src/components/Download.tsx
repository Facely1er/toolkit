// 📁 src/components/Download.tsx (or wherever it fits your structure)

import React from 'react';

export function Download() {
  return (
    <button
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      onClick={() => alert('Download triggered')}
    >
      Download
    </button>
  );
}
