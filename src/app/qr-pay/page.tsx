'use client'

import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { useAccount } from 'wagmi'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function QRPayPage() {
  const searchParams = useSearchParams()
  const merchantBasename = searchParams.get('merchant')
  const amount = searchParams.get('amt')
  const { address, isConnected } = useAccount()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handlePay = async () => {
    if (!merchantBasename) {
      alert('Invalid payment link')
      return
    }

    setIsLoading(true)
    
    // Simulate payment processing
    setTimeout(() => {
      const receiptId = Math.random().toString(36).substring(2, 15)
      router.push(`/confirmation?receipt=${receiptId}&merchant=${merchantBasename}&amount=${amount || '0'}`)
    }, 2000)
  }

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Connect Wallet to Pay</h1>
          <p className="text-gray-600 mb-6">You need to connect your wallet to complete this payment</p>
          <Link
            href="/"
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600"
          >
            Connect Wallet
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
              <h1 className="text-2xl font-bold text-gray-900">Payment Request</h1>
              <p className="text-gray-600">Complete payment via QR code</p>
            </div>
            <Link
              href="/"
              className="text-blue-500 hover:text-blue-600 font-medium"
            >
              ← Back to Home
            </Link>
          </div>
        </div>

        {/* Payment Details */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="space-y-6">
            {/* Payment Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">Payment Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-blue-800">Merchant:</span>
                  <span className="font-medium text-blue-900">{merchantBasename}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-800">Amount:</span>
                  <span className="font-medium text-blue-900">{amount || 'Custom'} ETH</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-blue-800">From:</span>
                  <span className="font-medium text-blue-900">{address?.slice(0, 6)}...{address?.slice(-4)}</span>
                </div>
              </div>
            </div>

            {/* Amount Input (if not pre-filled) */}
            {!amount && (
              <div>
                <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
                  Amount (ETH)
                </label>
                <input
                  type="number"
                  id="amount"
                  placeholder="0.001"
                  step="0.001"
                  min="0"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            )}

            {/* Payment Button */}
            <button
              onClick={handlePay}
              disabled={isLoading}
              className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Processing Payment...' : `Pay ${amount || 'Custom'} ETH`}
            </button>

            {/* Info */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h3 className="font-medium text-yellow-900 mb-2">Demo Payment</h3>
              <ul className="text-sm text-yellow-800 space-y-1">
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
