import { useEffect } from 'react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount } from 'wagmi'
import { useNavigate } from 'react-router-dom'

function Hero() {
  const { isConnected } = useAccount()
  const navigate = useNavigate()

  useEffect(() => {
    if (isConnected) navigate('/dashboard')
  }, [isConnected, navigate])

  return (
    <section className="flex flex-col items-center justify-center text-center px-6 pt-40 pb-24">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 mb-6">
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
        <span className="text-indigo-300 text-xs font-medium">EVM Smart Contract Deployment</span>
      </div>

      <h1 className="text-5xl font-bold text-white leading-tight max-w-3xl mb-5">
        Deploy Smart Contracts to Any{' '}
        <span className="text-indigo-400">EVM Chain</span>
      </h1>

      <p className="text-gray-400 text-lg max-w-xl mb-10 leading-relaxed">
        Compile, configure, and deploy your Solidity contracts to Ethereum,
        Polygon, Arbitrum, and more — all from one streamlined interface.
      </p>

      <ConnectButton />

      <p className="text-gray-600 text-xs mt-4">
        Supports MetaMask, WalletConnect, Coinbase Wallet, and more
      </p>
    </section>
  )
}

export default Hero
