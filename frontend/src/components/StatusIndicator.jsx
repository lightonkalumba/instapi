function StatusIndicator({ status, metrics }) {
  const getStatusConfig = () => {
    switch (status) {
      case 'generating':
        return {
          color: 'blue',
          icon: '⚡',
          title: 'Generating Code',
          message: 'Claude AI is creating your API...'
        }
      case 'deploying':
        return {
          color: 'yellow',
          icon: '🚀',
          title: 'Deploying to Modal',
          message: 'Deploying your API to the cloud...'
        }
      case 'success':
        return {
          color: 'green',
          icon: '✅',
          title: 'Success!',
          message: 'Your API is live and ready to use'
        }
      case 'error':
        return {
          color: 'red',
          icon: '❌',
          title: 'Error',
          message: 'Something went wrong'
        }
      default:
        return {
          color: 'gray',
          icon: '⏳',
          title: 'Waiting',
          message: 'Ready to generate'
        }
    }
  }

  const config = getStatusConfig()

  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200',
    yellow: 'bg-yellow-50 border-yellow-200',
    green: 'bg-green-50 border-green-200',
    red: 'bg-red-50 border-red-200',
    gray: 'bg-gray-50 border-gray-200'
  }

  return (
    <div className={`mt-6 card ${colorClasses[config.color]}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">{config.icon}</span>
          <div>
            <h3 className="font-semibold text-slate-800">{config.title}</h3>
            <p className="text-sm text-slate-600">{config.message}</p>
          </div>
        </div>

        {metrics && status === 'success' && (
          <div className="text-right">
            <div className="text-2xl font-bold text-primary-600">
              {metrics.total_time.toFixed(2)}s
            </div>
            <div className="text-xs text-slate-600">
              <div>Gen: {metrics.generation_time.toFixed(2)}s</div>
              <div>Deploy: {metrics.deployment_time?.toFixed(2) || '0.00'}s</div>
            </div>
          </div>
        )}
      </div>

      {(status === 'generating' || status === 'deploying') && (
        <div className="mt-4">
          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
            <div className="h-full bg-primary-500 animate-pulse" style={{ width: '70%' }}></div>
          </div>
        </div>
      )}
    </div>
  )
}

export default StatusIndicator
