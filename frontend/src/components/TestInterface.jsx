import { useState } from 'react'
import axios from 'axios'

function TestInterface({ endpointInfo }) {
  const [selectedEndpoint, setSelectedEndpoint] = useState(0)
  const [testInput, setTestInput] = useState('{"key": "value"}')
  const [testResponse, setTestResponse] = useState(null)
  const [testing, setTesting] = useState(false)
  const [error, setError] = useState(null)

  const handleTest = async () => {
    setTesting(true)
    setError(null)
    setTestResponse(null)

    try {
      const url = endpointInfo.urls[selectedEndpoint].url
      let response

      // Try to parse input as JSON
      let data = null
      try {
        data = JSON.parse(testInput)
      } catch (e) {
        // If not valid JSON, send as string
        data = testInput
      }

      // Make the request
      response = await axios.post(url, data, {
        headers: {
          'Content-Type': 'application/json'
        }
      })

      setTestResponse({
        status: response.status,
        data: response.data
      })
    } catch (err) {
      setError(err.response?.data || err.message)
    } finally {
      setTesting(false)
    }
  }

  return (
    <div className="mt-6 card">
      <h3 className="text-xl font-semibold text-slate-800 mb-4">
        Test Your API
      </h3>

      <div className="space-y-4">
        {/* Endpoint Selector */}
        {endpointInfo.urls.length > 1 && (
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Select Endpoint
            </label>
            <select
              value={selectedEndpoint}
              onChange={(e) => setSelectedEndpoint(Number(e.target.value))}
              className="input-field"
            >
              {endpointInfo.urls.map((urlInfo, index) => (
                <option key={index} value={index}>
                  {urlInfo.function || `Endpoint ${index + 1}`}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Test Input */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Request Body (JSON)
          </label>
          <textarea
            value={testInput}
            onChange={(e) => setTestInput(e.target.value)}
            rows={4}
            className="input-field font-mono text-sm"
            placeholder='{"key": "value"}'
          />
        </div>

        {/* Test Button */}
        <button
          onClick={handleTest}
          disabled={testing}
          className="btn-primary w-full flex items-center justify-center space-x-2"
        >
          {testing ? (
            <>
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Testing...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Send Request</span>
            </>
          )}
        </button>

        {/* Response Display */}
        {testResponse && (
          <div className="mt-4">
            <h4 className="text-sm font-semibold text-slate-700 mb-2">Response</h4>
            <div className="bg-slate-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-slate-100 text-sm font-mono">
                {JSON.stringify(testResponse, null, 2)}
              </pre>
            </div>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
            <h4 className="text-sm font-semibold text-red-700 mb-2">Error</h4>
            <pre className="text-red-600 text-sm overflow-x-auto">
              {JSON.stringify(error, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}

export default TestInterface
