import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();

  // Load orders from localStorage
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (!user) {
      navigate('/');
      return;
    }

    const savedOrders = localStorage.getItem('orders');
    if (savedOrders) {
      try {
        const ordersData = JSON.parse(savedOrders);
        // Sort orders by date (newest first)
        const sortedOrders = ordersData.sort((a, b) => new Date(b.date) - new Date(a.date));
        setOrders(sortedOrders);
      } catch (error) {
        console.error('Error loading orders:', error);
      }
    }
  }, [navigate]);

  // Filter orders based on status
  const filteredOrders = orders.filter(order => {
    if (filter === 'all') return true;
    return order.status === filter;
  });

  // Get status badge color
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-amber-100 text-amber-800';
    }
  };

  // Calculate order total
  const calculateOrderTotal = (items) => {
    return items.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0);
  };

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-amber-50 pt-20">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-amber-900 mb-2">Order History</h1>
            <p className="text-amber-600 mb-8">View your past orders and track their status</p>
            
            <div className="bg-white rounded-2xl shadow-lg p-12">
              <div className="text-6xl mb-4">📦</div>
              <h3 className="text-2xl font-bold text-amber-800 mb-2">No orders yet</h3>
              <p className="text-amber-600 mb-6">You haven't placed any orders yet.</p>
              <button
                onClick={() => navigate('/menu')}
                className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105"
              >
                Start Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "Metal, cursive" }} className="min-h-screen bg-amber-50 pt-20">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-amber-900 mb-2">Order History</h1>
          <p className="text-amber-600">View your past orders and track their status</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {['all', 'completed', 'processing', 'cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 capitalize ${
                filter === status
                  ? 'bg-amber-500 text-white shadow-lg'
                  : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
              }`}
            >
              {status === 'all' ? 'All Orders' : status}
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {filteredOrders.map((order) => (
            <div key={order.orderId} className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Order Header */}
              <div className="bg-amber-50 px-6 py-4 border-b border-amber-200">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="font-bold text-amber-900 text-lg">
                      Order #{order.orderId}
                    </h3>
                    <p className="text-amber-600 text-sm">
                      {new Date(order.date).toLocaleString('km-KH')}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4 mt-2 md:mt-0">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                      {order.status?.toUpperCase() || 'PROCESSING'}
                    </span>
                    <span className="text-lg font-bold text-amber-900">
                      ${order.total?.toFixed(2) || calculateOrderTotal(order.items).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-6">
                <div className="space-y-4">
                  {order.items.map((item) => (
                    <div key={`${order.orderId}-${item.id}`} className="flex items-center space-x-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80';
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-amber-900 truncate">{item.name}</h4>
                        <p className="text-amber-600 text-sm">Quantity: {item.quantity || 1}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-amber-900">
                          ${((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                        </p>
                        <p className="text-amber-600 text-sm">${item.price?.toFixed(2)} each</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Actions */}
                <div className="flex justify-between items-center mt-6 pt-4 border-t border-amber-200">
                  <div className="text-sm text-amber-600">
                    {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                  </div>
                  <div className="flex space-x-2">
                    <button className="px-4 py-2 border border-amber-500 text-amber-500 rounded-lg hover:bg-amber-50 transition-colors text-sm">
                      View Details
                    </button>
                    <button className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors text-sm">
                      Reorder
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty Filter State */}
        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-amber-800 mb-2">No orders found</h3>
            <p className="text-amber-600">No orders match your current filter.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;