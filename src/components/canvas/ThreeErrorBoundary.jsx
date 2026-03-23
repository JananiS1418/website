import { Component } from 'react'

export default class ThreeErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message ?? 'Unknown error',
    }
  }

  render() {
    const { hasError, message } = this.state
    const { children, onRetry } = this.props

    if (!hasError) return children

    return (
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 rounded-xl bg-white/90 p-6 backdrop-blur">
        <div className="text-center">
          <p className="text-sm font-semibold text-stone-900">Preview failed to load</p>
          <p className="mt-1 text-xs text-stone-600">
            {message}
          </p>
          <p className="mt-3 text-xs text-stone-500">
            Ensure <code className="rounded bg-stone-100 px-1 py-0.5 text-[11px]">public/assets/</code> contains the
            GLB and texture files, then use Retry.
          </p>
        </div>
        <button
          type="button"
          onClick={onRetry}
          className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-stone-800"
        >
          Retry preview
        </button>
      </div>
    )
  }
}

