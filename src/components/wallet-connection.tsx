'use client'

import { useAccount, useConnect, useDisconnect } from 'wagmi'
import { ConnectWallet } from '@coinbase/onchainkit/wallet'
import { useState } from 'react'

export function WalletConnection() {
  const { address, isConnected } = useAccount()
  const { disconnect } = useDisconnect()
  const [basename, setBasename] = useState<string>('')

  // Mock basename generation - in real app, this would come from Coinbase's API
  const generateBasename = () => {
    if (address) {
      // Generate a mock basename based on address
      const shortAddress = address.slice(2, 8)
      setBasename(`user${shortAddress}`)
    }
  }

  if (isConnected && address) {
    return (
      <div className="flex flex-col items-center space-y-4">
        <div className="bg-white p-4 rounded-lg shadow-md border">
          <h3 className="text-lg font-semibold mb-2">Wallet Connected</h3>
          <p className="text-sm text-gray-600 mb-2">
            Address: {address.slice(0, 6)}...{address.slice(-4)}
          </p>
          {basename ? (
            <p className="text-sm text-blue-600 font-medium">
              Basename: {basename}
            </p>
          ) : (
            <button
              onClick={generateBasename}
              className="text-sm bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
            >
              Generate Basename
            </button>
          )}
        </div>
        <button
          onClick={() => disconnect()}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Disconnect
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center space-y-4">
      <h2 className="text-xl font-semibold">Connect Your Wallet</h2>
      <ConnectWallet />
    </div>
  )
}
