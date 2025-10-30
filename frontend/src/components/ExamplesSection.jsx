import { useState, useEffect } from 'react'
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function ExamplesSection({ onExampleSelect }) {
  const [examples, setExamples] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchExamples()
  }, [])

  const fetchExamples = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/examples`)
      setExamples(response.data.examples)
    } catch (error) {
      console.error('Failed to fetch examples:', error)
      // Fallback examples
      setExamples([
        { id: 1, title: 'Email Validator', description: 'API that checks if an email address is valid' },
        { id: 2, title: 'Random Quote', description: 'API that returns a random inspirational quote' },
        { id: 3, title: 'UUID Generator', description: 'API that generates unique UUIDs' }
      ])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="mt-12 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  return (
    <div className="mt-12">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          Try an Example
        </h2>
        <p className="text-slate-600">
          Click on any example to get started quickly
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {examples.map((example) => (
          <button
            key={example.id}
            onClick={() => onExampleSelect(example.description)}
            className="card text-left hover:shadow-xl hover:scale-105 transition-all duration-200 cursor-pointer border-2 border-transparent hover:border-primary-300"
          >
            <div className="flex items-start space-x-3">
              <div className="bg-primary-100 p-2 rounded-lg flex-shrink-0">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-800 mb-1">
                  {example.title}
                </h3>
                <p className="text-sm text-slate-600">
                  {example.description}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export default ExamplesSection
