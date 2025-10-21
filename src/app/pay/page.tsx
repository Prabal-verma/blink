'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function PayPage() {
  const { address, isConnected } = useAccount()
  const router = useRouter()
  const [merchantInput, setMerchantInput] = useState('')
  const [amount, setAmount] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handlePay = async () => {
    if (!merchantInput || !amount) {
      alert('Please fill in all fields')
      return
    }

    setIsLoading(true)
    
    // Simulate payment processing
    setTimeout(() => {
      const receiptId = Math.random().toString(36).substring(2, 15)
      router.push(`/confirmation?receipt=${receiptId}&merchant=${merchantInput}&amount=${amount}`)
    }, 2000)
  }

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please Connect Wallet</h1>
          <p className="text-gray-600 mb-6">You need to connect your wallet to make payments</p>
          <Link
            href="/"
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
          >
            Go Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Send Payment</h1>
              <p className="text-gray-600">Pay merchants using Basename or address</p>
            </div>
            <Link
              href="/"
              className="text-blue-500 hover:text-blue-600 font-medium"
            >
              ← Back to Home
            </Link>
          </div>
        </div>

        {/* Payment Form */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="space-y-6">
            {/* Merchant Input */}
            <div>
              <label htmlFor="merchant" className="block text-sm font-medium text-gray-700 mb-2">
                Merchant Basename or Address
              </label>
              <input
                type="text"
                id="merchant"
                value={merchantInput}
                onChange={(e) => setMerchantInput(e.target.value)}
                placeholder="Enter basename (e.g., merchant123) or address"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-sm text-gray-500 mt-1">
                You can enter a Basename like "merchant123" or a full wallet address
              </p>
            </div>

            {/* Amount Input */}
            <div>
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
                Amount (ETH)
              </label>
              <input
                type="number"
                id="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.001"
                step="0.001"
                min="0"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Payment Button */}
            <button
              onClick={handlePay}
              disabled={isLoading || !merchantInput || !amount}
              className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Processing Payment...' : 'Pay'}
            </button>

            {/* Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-medium text-blue-900 mb-2">Payment Info</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• This is a demo - no real transactions will occur</li>
                <li>• You'll be redirected to a confirmation page</li>
                <li>• A receipt ID will be generated for tracking</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
