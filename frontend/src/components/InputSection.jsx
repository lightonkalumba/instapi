function InputSection({ description, setDescription, onGenerate, status }) {
  const isGenerating = status === 'generating' || status === 'deploying'

  return (
    <div className="card">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
          Describe Your API
        </h2>
        <p className="text-slate-600 dark:text-slate-400">
          Enter a natural language description of the API you want to create
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            API Description
          </label>
          <textarea
            id="description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={isGenerating}
            placeholder='e.g., "API that checks if an email is valid and returns domain information"'
            className="input-field resize-none disabled:bg-slate-100 disabled:cursor-not-allowed"
          />
        </div>

        <button
          onClick={onGenerate}
          disabled={isGenerating || !description.trim()}
          className="btn-primary w-full flex items-center justify-center space-x-2"
        >
          {isGenerating ? (
            <>
              <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Generating...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span>Generate & Deploy API</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default InputSection
