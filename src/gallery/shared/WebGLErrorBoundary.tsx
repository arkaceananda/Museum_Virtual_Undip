import { Component, type ErrorInfo, type ReactNode } from 'react'

interface WebGLErrorBoundaryProps {
  children: ReactNode
  fallbackTitle?: string
  fallbackMessage?: string
  onRetry?: () => void
}

interface WebGLErrorBoundaryState {
  hasError: boolean
  errorMessage: string
}

/**
 * Menangkap error WebGL / Three.js / jaringan aset agar tidak menyebabkan
 * layar navy kosong (#081220) di perangkat mobile maupun desktop.
 */
export class WebGLErrorBoundary extends Component<
  WebGLErrorBoundaryProps,
  WebGLErrorBoundaryState
> {
  state: WebGLErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  }

  static getDerivedStateFromError(error: Error): WebGLErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Terjadi kendala saat memuat tampilan 3D.',
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[WebGLErrorBoundary]', error, info.componentStack)
  }

  private handleReload = () => {
    if (this.props.onRetry) {
      this.setState({ hasError: false, errorMessage: '' })
      this.props.onRetry()
    } else {
      window.location.reload()
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9998,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            background: 'radial-gradient(circle at 50% 35%, #122442 0%, #081220 75%)',
            color: '#f8fafc',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          <div
            style={{
              maxWidth: '420px',
              width: '100%',
              background: 'rgba(11, 29, 58, 0.9)',
              border: '1px solid rgba(212, 175, 55, 0.45)',
              borderRadius: '16px',
              padding: '24px',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                color: '#d4af37',
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              Museum Virtual UNDIP
            </div>
            <h2 style={{ margin: '0 0 10px', fontSize: '1.15rem', fontWeight: 700 }}>
              {this.props.fallbackTitle ?? 'Tampilan 3D Mengalami Kendala'}
            </h2>
            <p style={{ margin: '0 0 14px', fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.5 }}>
              {this.props.fallbackMessage ??
                'Perangkat atau browser gagal menginisialisasi grafis 3D (WebGL). Silakan muat ulang halaman atau gunakan browser Chrome/Safari terbaru.'}
            </p>
            <div
              style={{
                fontSize: '0.75rem',
                color: '#94a3b8',
                background: 'rgba(0, 0, 0, 0.25)',
                padding: '8px 10px',
                borderRadius: '8px',
                marginBottom: '16px',
                wordBreak: 'break-word',
              }}
            >
              {this.state.errorMessage}
            </div>
            <button
              type="button"
              onClick={this.handleReload}
              style={{
                padding: '10px 20px',
                borderRadius: '10px',
                border: '1px solid #d4af37',
                background: 'rgba(212, 175, 55, 0.2)',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              Muat Ulang
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
