const features = [
  {
    title: 'Multi-Chain Support',
    description: 'Deploy to Ethereum, Polygon, Arbitrum, Optimism, Base, and any EVM-compatible chain.',
  },
  {
    title: 'Solidity Compiler',
    description: 'Built-in compiler with configurable versions, optimizer settings, and ABI export.',
  },
  {
    title: 'Constructor Arguments',
    description: 'Easily encode and pass constructor arguments with type-safe form inputs.',
  },
  {
    title: 'Deployment History',
    description: 'Track all your deployments with addresses, tx hashes, and block timestamps.',
  },
  {
    title: 'Verified Contracts',
    description: 'Automatic source verification on Etherscan and other block explorers.',
  },
  {
    title: 'Gas Estimator',
    description: 'Preview gas costs before deploying so there are no surprises.',
  },
]

function Features() {
  return (
    <section id="features" className="px-6 pb-24 max-w-5xl mx-auto">
      <h2 className="text-2xl font-semibold text-white text-center mb-3">
        Everything you need to ship on-chain
      </h2>
      <p className="text-gray-400 text-sm text-center mb-12">
        A complete toolkit for smart contract deployment without the complexity.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((f) => (
          <div
            key={f.title}
            className="border border-gray-800 rounded-lg p-5 bg-gray-900/50 hover:border-gray-700 transition-colors"
          >
            <h3 className="text-white font-medium text-sm mb-2">{f.title}</h3>
            <p className="text-gray-400 text-xs leading-relaxed">{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Features
