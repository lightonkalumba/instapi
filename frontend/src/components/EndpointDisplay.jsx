function EndpointDisplay({ endpointInfo }) {
  return (
    <div className="mt-6 card bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
      <div className="flex items-start space-x-3 mb-4">
        <div className="bg-green-500 p-2 rounded-lg">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-slate-800">
            API Deployed Successfully!
          </h3>
          <p className="text-sm text-slate-600 mt-1">
            Your API is now live and accessible at the following endpoints
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {endpointInfo.urls.map((urlInfo, index) => (
          <div key={index} className="bg-white rounded-lg p-4 border border-green-200">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-slate-700">
                {urlInfo.function || 'Endpoint'}
              </span>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                LIVE
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={urlInfo.url}
                readOnly
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm font-mono"
              />
              <button
                onClick={() => navigator.clipboard.writeText(urlInfo.url)}
                className="px-3 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded transition-colors"
                title="Copy URL"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
              <a
                href={urlInfo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 bg-slate-200 hover:bg-slate-300 rounded transition-colors"
                title="Open in new tab"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-green-200">
        <p className="text-sm text-slate-600">
          <strong>App Name:</strong> {endpointInfo.app_name}
        </p>
      </div>
    </div>
  )
}

export default EndpointDisplay
