import { useAccount, useDisconnect } from 'wagmi'
import { useNavigate } from 'react-router-dom'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useEffect } from 'react'

function Dashboard() {
  const { address, isConnected } = useAccount()
  const { disconnect } = useDisconnect()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isConnected) navigate('/')
  }, [isConnected, navigate])

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center gap-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center mb-2">
          <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-white">You're Connected</h1>
        <p className="text-gray-400 text-sm font-mono">{address}</p>
      </div>
      <ConnectButton showBalance={false} />
      <button
        onClick={() => disconnect()}
        className="px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 font-medium rounded-lg border border-red-600/30 transition-colors text-sm"
      >
        Disconnect
      </button>
    </div>
  )
}

export default Dashboard
