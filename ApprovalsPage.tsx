import React, { useState } from 'react';
import { CheckCircle, XCircle, Clock } from 'lucide-react';
import { mockProducts } from '../../utils/mockData';
import { getImage } from '../../utils/imageMap';

export function ApprovalsPage() {
  const [products] = useState(mockProducts.slice(0, 3));

  const handleApprove = (id: string) => {
    alert(`Product ${id} approved!`);
  };

  const handleReject = (id: string) => {
    alert(`Product ${id} rejected!`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Product Approvals</h1>
          <p className="text-gray-600">Review and approve seller products</p>
        </div>

        <div className="space-y-6">
          {products.map(product => (
            <div key={product.id} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex gap-6">
                <img
                  src={getImage(product.images[0])}
                  alt={product.name}
                  className="w-48 h-48 object-cover rounded-lg"
                />
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                      <p className="text-gray-600 mb-2">{product.description}</p>
                      <p className="text-sm text-gray-500">
                        Seller: {product.sellerName} • Category: {product.category}
                      </p>
                    </div>
                    {product.approved ? (
                      <span className="flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Approved
                      </span>
                    ) : (
                      <span className="flex items-center px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                        <Clock className="w-4 h-4 mr-1" />
                        Pending
                      </span>
                    )}
                  </div>

                  {/* Pricing Information */}
                  <div className="bg-gradient-to-r from-blue-50 to-amber-50 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-gray-900 mb-3">Dual Pricing Details</h4>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-gray-600 mb-1">Retail Price</div>
                        <div className="text-lg font-bold text-blue-600">
                          LKR {product.retailPrice.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-600 mb-1">Wholesale Price</div>
                        <div className="text-lg font-bold text-green-600">
                          LKR {product.wholesalePrice.toLocaleString()}
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-600 mb-1">Wholesale Threshold</div>
                        <div className="text-lg font-bold text-amber-600">
                          {product.wholesaleThreshold} items
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 text-xs text-gray-600">
                      Savings: LKR {(product.retailPrice - product.wholesalePrice).toLocaleString()} per item
                    </div>
                  </div>

                  {/* Stock Info */}
                  <div className="mb-4 text-sm">
                    <span className="text-gray-600">Stock: </span>
                    <span className="font-semibold">{product.stock} units</span>
                  </div>

                  {/* Actions */}
                  {!product.approved && (
                    <div className="flex space-x-3">
                      <button
                        onClick={() => handleApprove(product.id)}
                        className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <CheckCircle className="w-5 h-5" />
                        <span>Approve Product</span>
                      </button>
                      <button
                        onClick={() => handleReject(product.id)}
                        className="flex items-center space-x-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                      >
                        <XCircle className="w-5 h-5" />
                        <span>Reject</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
