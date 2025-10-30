import { useState } from 'react'
import axios from 'axios'
import Header from './components/Header'
import InputSection from './components/InputSection'
import StatusIndicator from './components/StatusIndicator'
import CodeDisplay from './components/CodeDisplay'
import EndpointDisplay from './components/EndpointDisplay'
import TestInterface from './components/TestInterface'
import ExamplesSection from './components/ExamplesSection'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function App() {
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState('idle') // idle, generating, deploying, success, error
  const [generatedCode, setGeneratedCode] = useState('')
  const [endpointInfo, setEndpointInfo] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')
  const [metrics, setMetrics] = useState(null)

  const handleGenerate = async () => {
    if (!description.trim()) {
      setErrorMessage('Please enter an API description')
      return
    }

    setStatus('generating')
    setErrorMessage('')
    setGeneratedCode('')
    setEndpointInfo(null)
    setMetrics(null)

    try {
      const response = await axios.post(`${API_BASE_URL}/api/generate`, {
        description: description,
        auto_deploy: true
      })

      const data = response.data

      if (data.status === 'success') {
        setGeneratedCode(data.code)
        setMetrics({
          generation_time: data.generation_time,
          deployment_time: data.deployment_time,
          total_time: data.total_time
        })

        if (data.deployment && data.deployment.status === 'success') {
          setStatus('success')
          setEndpointInfo({
            name: data.endpoint_name,
            urls: data.deployment.urls,
            app_name: data.deployment.app_name
          })
        } else {
          setStatus('error')
          setErrorMessage(data.deployment?.error || 'Deployment failed')
        }
      } else {
        setStatus('error')
        setErrorMessage(data.validation?.error || 'Generation failed')
        setGeneratedCode(data.code)
      }
    } catch (error) {
      setStatus('error')
      setErrorMessage(error.response?.data?.detail || error.message || 'An error occurred')
    }
  }

  const handleExampleSelect = (exampleDescription) => {
    setDescription(exampleDescription)
  }

  const handleReset = () => {
    setStatus('idle')
    setDescription('')
    setGeneratedCode('')
    setEndpointInfo(null)
    setErrorMessage('')
    setMetrics(null)
  }

  return (
    <div className="min-h-screen">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Input Section */}
        <InputSection
          description={description}
          setDescription={setDescription}
          onGenerate={handleGenerate}
          status={status}
        />

        {/* Status Indicator */}
        {status !== 'idle' && (
          <StatusIndicator status={status} metrics={metrics} />
        )}

        {/* Error Message */}
        {errorMessage && (
          <div className="mt-6 card bg-red-50 border-red-200">
            <div className="flex items-start">
              <svg className="w-6 h-6 text-red-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="ml-3">
                <h3 className="text-red-800 font-semibold">Error</h3>
                <p className="text-red-600 mt-1">{errorMessage}</p>
              </div>
            </div>
          </div>
        )}

        {/* Generated Code Display */}
        {generatedCode && (
          <CodeDisplay code={generatedCode} />
        )}

        {/* Endpoint Information */}
        {endpointInfo && (
          <EndpointDisplay endpointInfo={endpointInfo} />
        )}

        {/* Test Interface */}
        {endpointInfo && (
          <TestInterface endpointInfo={endpointInfo} />
        )}

        {/* Reset Button */}
        {status !== 'idle' && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={handleReset}
              className="btn-secondary"
            >
              Generate Another API
            </button>
          </div>
        )}

        {/* Examples Section (show only when idle) */}
        {status === 'idle' && (
          <ExamplesSection onExampleSelect={handleExampleSelect} />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 pb-8 text-center text-slate-600">
        <p>Built with Claude AI + Modal + FastAPI</p>
        <p className="text-sm mt-2">Generate APIs in under 15 seconds</p>
      </footer>
    </div>
  )
}

export default App
