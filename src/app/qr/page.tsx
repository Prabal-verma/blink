'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'
import Link from 'next/link'
import { QRCodeCanvas } from 'qrcode.react'

export default function QRPage() {
  const { address, isConnected } = useAccount()
  const [basename, setBasename] = useState('')
  const [amount, setAmount] = useState('')
  const [generatedQR, setGeneratedQR] = useState(false)

  const generatePaylink = () => {
    if (!basename) {
      alert('Please enter a basename')
      return
    }
    setGeneratedQR(true)
  }

  const getPaylink = () => {
    const baseUrl = 'https://paybase.app'
    const params = new URLSearchParams()
    if (amount) params.append('amt', amount)
    return `${baseUrl}/${basename}${params.toString() ? '?' + params.toString() : ''}`
  }

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please Connect Wallet</h1>
          <p className="text-gray-600 mb-6">You need to connect your wallet to generate QR codes</p>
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
              <h1 className="text-2xl font-bold text-gray-900">Generate Payment QR</h1>
              <p className="text-gray-600">Create QR codes for others to pay you</p>
            </div>
            <Link
              href="/"
              className="text-blue-500 hover:text-blue-600 font-medium"
            >
              ← Back to Home
            </Link>
          </div>
        </div>

        {!generatedQR ? (
          /* QR Generation Form */
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="space-y-6">
              {/* Basename Input */}
              <div>
                <label htmlFor="basename" className="block text-sm font-medium text-gray-700 mb-2">
                  Your Basename
                </label>
                <input
                  type="text"
                  id="basename"
                  value={basename}
                  onChange={(e) => setBasename(e.target.value)}
                  placeholder="Enter your basename (e.g., merchant123)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-sm text-gray-500 mt-1">
                  This will be used in the payment link: paybase.app/{basename || 'yourname'}
                </p>
              </div>

              {/* Amount Input (Optional) */}
              <div>
                <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-2">
                  Amount (ETH) - Optional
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
                <p className="text-sm text-gray-500 mt-1">
                  Leave empty to let payers choose the amount
                </p>
              </div>

              {/* Generate Button */}
              <button
                onClick={generatePaylink}
                disabled={!basename}
                className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                Generate QR Code
              </button>
            </div>
          </div>
        ) : (
          /* QR Code Display */
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-4">Your Payment QR Code</h3>
              
              {/* QR Code */}
              <div className="flex justify-center mb-6">
                <Link href={`/qr-pay?merchant=${basename}${amount ? `&amt=${amount}` : ''}`}>
                  <div className="bg-white p-4 rounded-lg border-2 border-gray-200 hover:border-blue-300 cursor-pointer transition-colors">
                    <QRCodeCanvas
                      value={getPaylink()}
                      size={200}
                      level="M"
                      includeMargin={true}
                    />
                  </div>
                </Link>
              </div>
              <p className="text-sm text-gray-600 mb-4">Click the QR code to test the payment flow</p>

              {/* Payment Link */}
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <p className="text-sm text-gray-600 mb-2">Payment Link:</p>
                <p className="font-mono text-sm break-all text-blue-600">
                  {getPaylink()}
                </p>
              </div>

              {/* Instructions */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h4 className="font-medium text-blue-900 mb-2">How to Use:</h4>
                <ul className="text-sm text-blue-800 space-y-1 text-left">
                  <li>• Share this QR code with customers</li>
                  <li>• They can scan it to open the payment flow</li>
                  <li>• The amount will be pre-filled if specified</li>
                  <li>• Clicking the QR opens the payment page</li>
                </ul>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(getPaylink())
                    alert('Link copied to clipboard!')
                  }}
                  className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Copy Payment Link
                </button>
                <button
                  onClick={() => setGeneratedQR(false)}
                  className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Generate New QR
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
