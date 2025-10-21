'use client'

import { useAccount, useBalance } from 'wagmi'
import { WalletConnection } from '@/components/wallet-connection'
import { useState } from 'react'
import Link from 'next/link'

export default function Home() {
  const { address, isConnected } = useAccount()
  const { data: balance } = useBalance({
    address: address,
  })
  const [basename, setBasename] = useState<string>('')

  // Mock basename generation
  const generateBasename = () => {
    if (address) {
      const shortAddress = address.slice(2, 8)
      setBasename(`user${shortAddress}`)
    }
  }

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Blink</h1>
            <p className="text-gray-600">Smart Wallet Payments</p>
          </div>
          <WalletConnection />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Blink</h1>
              <p className="text-gray-600">Smart Wallet Payments</p>
            </div>
            <WalletConnection />
          </div>
        </div>

        {/* Balance Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Your Balance</h2>
          <div className="text-3xl font-bold text-green-600 mb-2">
            {balance ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}` : '0.0000 ETH'}
          </div>
          <p className="text-gray-600">
            Address: {address?.slice(0, 6)}...{address?.slice(-4)}
          </p>
          {basename && (
            <p className="text-blue-600 font-medium mt-2">
              Basename: {basename}
            </p>
          )}
          {!basename && (
            <button
              onClick={generateBasename}
              className="mt-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Generate Basename
            </button>
          )}
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pay Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">Send Payment</h3>
            <p className="text-gray-600 mb-4">
              Pay merchants using their Basename or address
            </p>
            <Link
              href="/pay"
              className="block w-full bg-blue-500 text-white text-center py-3 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Pay Now
            </Link>
          </div>

          {/* QR Code Card */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-4">Receive Payment</h3>
            <p className="text-gray-600 mb-4">
              Generate QR code for others to pay you
            </p>
            <Link
              href="/qr"
              className="block w-full bg-green-500 text-white text-center py-3 rounded-lg hover:bg-green-600 transition-colors"
            >
              Generate QR
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}