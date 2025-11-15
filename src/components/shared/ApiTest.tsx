import React, { useState, useEffect } from 'react'
import { testApi } from '../../api'

export default function ApiTest() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)
  const [apiUrl, setApiUrl] = useState('')

  useEffect(() => {
    const fetchTestData = async () => {
      try {
        setLoading(true)
        setError(null)
        setApiUrl(import.meta.env.VITE_API_URL || 'http://localhost:8000')

        const response = await testApi()
        setData(response.data)
      } catch (err) {
        setError(err.message || 'Failed to fetch from API')
        console.error('API Test Error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchTestData()
  }, [])

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">🧪 API Connectivity Test</h2>

      <div className="space-y-4">
        {/* API URL Info */}
        <div className="p-4 bg-gray-50 rounded-md border border-gray-200">
          <p className="text-sm text-gray-600">
            <span className="font-medium">Backend URL:</span> <code className="bg-gray-200 px-2 py-1 rounded text-xs">{apiUrl}</code>
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="p-4 bg-blue-50 rounded-md border border-blue-200 flex items-center gap-2">
            <div className="animate-spin h-5 w-5 border-2 border-blue-600 border-t-transparent rounded-full"></div>
            <span className="text-blue-700">Connecting to backend...</span>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="p-4 bg-red-50 rounded-md border border-red-200">
            <p className="text-red-700 font-medium">❌ Error connecting to backend</p>
            <p className="text-red-600 text-sm mt-1">{error}</p>
            <p className="text-red-600 text-xs mt-2">
              Make sure the Laravel backend is running on {apiUrl}
            </p>
          </div>
        )}

        {/* Success State */}
        {data && !loading && (
          <div className="p-4 bg-green-50 rounded-md border border-green-200">
            <p className="text-green-700 font-medium"> Successfully connected to backend!</p>
            <div className="mt-3 bg-white p-3 rounded border border-green-200 text-xs font-mono">
              <div className="text-gray-600 mb-2">Response:</div>
              <pre className="text-green-700 overflow-auto max-h-40">
                {JSON.stringify(data, null, 2)}
              </pre>
            </div>
          </div>
        )}

        {/* Retry Button */}
        <div>
          <button
            onClick={() => window.location.reload()}
            className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition"
          >
            🔄 Retry Connection
          </button>
        </div>
      </div>
    </div>
  )
}
