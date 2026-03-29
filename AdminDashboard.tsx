import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Package,
  ShoppingBag,
  DollarSign,
  TrendingUp,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';
import { mockProducts, mockSellers, mockOrders } from '../../data/mockData';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  const pendingApprovals = mockSellers.filter((s) => !s.approved).length;
  const totalRevenue = mockOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const activeOrders = mockOrders.filter((o) => o.status !== 'delivered' && o.status !== 'cancelled').length;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">GamiSaviya.lk System Overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6">
            <Users className="w-10 h-10 mb-3 opacity-80" />
            <p className="text-3xl font-bold mb-1">{mockSellers.length}</p>
            <p className="text-blue-50">Total Sellers</p>
          </div>

          <div className="bg-gradient-to-br from-amber-500 to-orange-500 text-white rounded-xl p-6">
            <Package className="w-10 h-10 mb-3 opacity-80" />
            <p className="text-3xl font-bold mb-1">{mockProducts.length}</p>
            <p className="text-amber-50">Total Products</p>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-emerald-500 text-white rounded-xl p-6">
            <ShoppingBag className="w-10 h-10 mb-3 opacity-80" />
            <p className="text-3xl font-bold mb-1">{mockOrders.length}</p>
            <p className="text-green-50">Total Orders</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-6">
            <DollarSign className="w-10 h-10 mb-3 opacity-80" />
            <p className="text-3xl font-bold mb-1">LKR {totalRevenue}</p>
            <p className="text-purple-50">Platform Revenue</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <button
            onClick={() => navigate('/admin/seller-approval')}
            className="bg-white rounded-xl p-6 border-2 border-orange-200 hover:border-orange-400 hover:shadow-lg transition text-left relative"
          >
            {pendingApprovals > 0 && (
              <span className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                {pendingApprovals}
              </span>
            )}
            <AlertCircle className="w-8 h-8 text-orange-600 mb-3" />
            <h3 className="font-bold text-lg text-gray-900 mb-2">Seller Approvals</h3>
            <p className="text-gray-600 text-sm">Review pending seller applications</p>
          </button>

          <button
            onClick={() => navigate('/admin/product-approval')}
            className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-gray-300 hover:shadow-lg transition text-left"
          >
            <CheckCircle className="w-8 h-8 text-green-600 mb-3" />
            <h3 className="font-bold text-lg text-gray-900 mb-2">Product Approvals</h3>
            <p className="text-gray-600 text-sm">Approve or reject product listings</p>
          </button>

          <button
            onClick={() => navigate('/admin/users')}
            className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-gray-300 hover:shadow-lg transition text-left"
          >
            <Users className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="font-bold text-lg text-gray-900 mb-2">User Management</h3>
            <p className="text-gray-600 text-sm">Manage all platform users</p>
          </button>
        </div>

        {/* Recent Activity */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Orders</h2>
              <button
                onClick={() => navigate('/admin/orders')}
                className="text-amber-600 hover:text-amber-700 font-semibold text-sm"
              >
                View All
              </button>
            </div>
            <div className="space-y-3">
              {mockOrders.slice(0, 5).map((order) => (
                <div
                  key={order.id}
                  className="flex justify-between items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                >
                  <div>
                    <p className="font-semibold text-gray-900">#{order.id}</p>
                    <p className="text-sm text-gray-600">{order.buyerName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-amber-600">LKR {order.totalAmount}</p>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        order.status === 'delivered'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Platform Stats */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Platform Statistics</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-gray-700">Active Orders</span>
                <span className="text-2xl font-bold text-blue-600">{activeOrders}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-gray-700">Approved Sellers</span>
                <span className="text-2xl font-bold text-green-600">
                  {mockSellers.filter((s) => s.approved).length}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-amber-50 rounded-lg">
                <span className="text-gray-700">Listed Products</span>
                <span className="text-2xl font-bold text-amber-600">
                  {mockProducts.filter((p) => p.approved).length}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                <span className="text-gray-700">Average Order Value</span>
                <span className="text-2xl font-bold text-purple-600">
                  LKR {mockOrders.length > 0 ? Math.round(totalRevenue / mockOrders.length) : 0}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
