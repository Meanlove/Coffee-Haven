import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import Swal from 'sweetalert2';
import { useAuth } from '../contexts/AuthContext';

const Cart = () => {
  const { isLoggedIn } = useAuth();
  const { items, updateQuantity, removeFromCart, clearCart, total, itemCount } = useCart();
  const navigate = useNavigate();
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);
  const [formData, setFormData] = useState({
    phone: '',
    location: '',
    notes: ''
  });

  const subtotal = total / 1.1;
  const tax = total - subtotal;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const resetModalStates = () => {
    setIsRegisterMode(false);
    setShowForgotPassword(false);
  };

  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const handleCheckoutClick = () => {
    if (items.length === 0) {
      Swal.fire({
        title: 'កន្ត្រកទទេ!',
        text: 'សូមបន្ថែមឥវ៉ាន់មុនពេលបញ្ជាទិញ។',
        icon: 'warning',
        draggable: true,
        confirmButtonText: 'យល់ព្រម',
        background: '#fefce8',
        color: '#92400e',
        confirmButtonColor: '#d97706'
      });
      return;
    }

    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (!user) {
      Swal.fire({
        title: 'ត្រូវការចូលគណនី!',
        text: 'សូមចូលគណនីមុនពេលបញ្ជាទិញ!',
        icon: 'warning',
        draggable: true,
        confirmButtonText: 'ចូលគណនី',
        cancelButtonText: 'បោះបង់',
        showCancelButton: true,
        background: '#fefce8',
        color: '#92400e',
        confirmButtonColor: '#d97706',
        cancelButtonColor: '#6b7280'
      }).then((result) => {
        if (result.isConfirmed) {
          setShowLoginModal(true);
        }
      });
      return;
    }

    setShowCheckoutForm(true);
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.phone.trim()) {
      Swal.fire({
        title: 'លេខទូរស៍ព្ទទទេ!',
        text: 'សូមបញ្ចូលលេខទូរស៍ព្ទ!',
        icon: 'error',
        draggable: true,
        confirmButtonText: 'យល់ព្រម',
        background: '#fefce8',
        color: '#92400e',
        confirmButtonColor: '#d97706'
      });
      return;
    }

    if (!formData.location.trim()) {
      Swal.fire({
        title: 'ទីតាំងទទេ!',
        text: 'សូមបញ្ចូលទីតាំង!',
        icon: 'error',
        draggable: true,
        confirmButtonText: 'យល់ព្រម',
        background: '#fefce8',
        color: '#92400e',
        confirmButtonColor: '#d97706'
      });
      return;
    }

    // Show QR Code for payment instead of confirmation dialog
    setShowCheckoutForm(false);
    setShowQRCode(true);
  };

  const handlePaymentConfirmed = () => {
    // User confirms they've paid with QR code
    processOrder();
    setShowQRCode(false);
  };

  const processOrder = () => {
    // Get user info
    const user = JSON.parse(localStorage.getItem('user'));

    // Create order
    const orderData = {
      orderId: 'ORD-' + Date.now(),
      items: items,
      total: total,
      customerInfo: {
        name: user.name,
        email: user.email,
        phone: formData.phone,
        location: formData.location,
        notes: formData.notes
      },
      date: new Date().toLocaleString('km-KH'),
      status: 'pending'
    };

    // Save order to localStorage
    const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    existingOrders.push(orderData);
    localStorage.setItem('orders', JSON.stringify(existingOrders));

    // Clear cart
    clearCart();
    
    // Reset form
    setFormData({
      phone: '',
      location: '',
      notes: ''
    });
    
    // Show success message
    Swal.fire({
      title: 'បញ្ជាទិញជោគជ័យ! 🎉',
      html: `
        <div class="text-center">
          <p class="text-lg">លេខបញ្ជាទិញ: <strong>${orderData.orderId}</strong></p>
          <p class="mt-2">យើងនឹងទំនាក់ទំនងទៅកាន់អ្នកតាមរយៈលេខទូរស៍ព្ទឆាប់ៗនេះ!</p>
        </div>
      `,
      icon: 'success',
      draggable: true,
      confirmButtonText: 'យល់ព្រម',
      background: '#fefce8',
      color: '#92400e',
      confirmButtonColor: '#d97706',
      timer: 5000,
      timerProgressBar: true
    }).then(() => {
      navigate('/');
    });
  };

  const closeCheckoutForm = () => {
    setShowCheckoutForm(false);
    setFormData({
      phone: '',
      location: '',
      notes: ''
    });
  };

  const closeQRCodeModal = () => {
    setShowQRCode(false);
  };

  const handleRemoveItem = (item) => {
    Swal.fire({
      title: 'លុបឥវ៉ាន់?',
      text: `តើអ្នកពិតជាចង់លុប ${item.name} ចេញពីកន្ត្រកមែនទេ?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'លុប',
      cancelButtonText: 'បោះបង់',
      draggable: true,
      background: '#fefce8',
      color: '#92400e',
      confirmButtonColor: '#d97706',
      cancelButtonColor: '#6b7280'
    }).then((result) => {
      if (result.isConfirmed) {
        removeFromCart(item.id);
        Swal.fire({
          title: 'បានលុប!',
          text: 'ឥវ៉ាន់ត្រូវបានលុបចេញពីកន្ត្រក',
          icon: 'success',
          draggable: true,
          confirmButtonText: 'យល់ព្រម',
          background: '#fefce8',
          color: '#92400e',
          confirmButtonColor: '#d97706',
          timer: 2000
        });
      }
    });
  };

  const handleClearCart = () => {
    if (items.length === 0) return;

    Swal.fire({
      title: 'លុបកន្ត្រកទាំងអស់?',
      text: 'តើអ្នកពិតជាចង់លុបឥវ៉ាន់ទាំងអស់ចេញពីកន្ត្រកមែនទេ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'លុបទាំងអស់',
      cancelButtonText: 'បោះបង់',
      draggable: true,
      background: '#fefce8',
      color: '#92400e',
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6b7280'
    }).then((result) => {
      if (result.isConfirmed) {
        clearCart();
        Swal.fire({
          title: 'បានលុប!',
          text: 'កន្ត្រកត្រូវបានលុបចេញទាំងអស់',
          icon: 'success',
          draggable: true,
          confirmButtonText: 'យល់ព្រម',
          background: '#fefce8',
          color: '#92400e',
          confirmButtonColor: '#d97706',
          timer: 2000
        });
      }
    });
  };

  return (
    <div style={{fontFamily: "Metal, cursive"}} className="min-h-screen bg-amber-50 pt-20">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-amber-900 mb-2">កន្ត្រកទិញឥវ៉ាន់</h1>
          <p className="text-amber-600">ពិនិត្យមើលឥវ៉ាន់របស់អ្នក</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-amber-800">
                  ឥវ៉ាន់ក្នុងកន្ត្រក ({items.length})
                </h2>
                {items.length > 0 && (
                  <button 
                    onClick={handleClearCart}
                    className="text-red-500 hover:text-red-700 text-sm font-semibold transition-colors duration-200 px-4 py-2 border border-red-300 rounded-lg hover:bg-red-50"
                  >
                    🗑️ លុបទាំងអស់
                  </button>
                )}
              </div>
              
              {items.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🛒</div>
                  <p className="text-amber-600 text-lg mb-4">កន្ត្រកទទេ</p>
                  <Link 
                    to="/menu" 
                    className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 inline-block"
                  >
                    ទៅទិញឥវ៉ាន់
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map(item => (
                    <div key={item.id} className="flex items-center space-x-4 bg-amber-50 rounded-xl p-4 border border-amber-200 hover:border-amber-300 transition-colors duration-200">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80';
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-amber-900 text-lg truncate">{item.name}</h3>
                        <p className="text-amber-600 text-sm mb-1 line-clamp-2">{item.description}</p>
                        <p className="text-amber-700 font-bold">${item.price?.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <button 
                          onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                          className="w-8 h-8 bg-amber-200 hover:bg-amber-300 rounded-full flex items-center justify-center transition-colors duration-200 font-bold"
                        >
                          -
                        </button>
                        <span className="font-semibold text-amber-900 w-8 text-center">{item.quantity || 1}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                          className="w-8 h-8 bg-amber-200 hover:bg-amber-300 rounded-full flex items-center justify-center transition-colors duration-200 font-bold"
                        >
                          +
                        </button>
                      </div>
                      <div className="text-right min-w-20">
                        <p className="text-amber-700 font-bold mb-2">
                          ${((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                        </p>
                        <button 
                          onClick={() => handleRemoveItem(item)}
                          className="text-red-500 hover:text-red-700 transition-colors duration-200 p-1"
                          title="Remove item"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-amber-800 mb-6">សរុបគណនី</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-amber-700">
                  <span>សរុបឥវ៉ាន់ ({itemCount} items):</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-amber-700">
                  <span>ពន្ធ (10%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-amber-200 pt-3">
                  <div className="flex justify-between text-lg font-bold text-amber-900">
                    <span>សរុប:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleCheckoutClick}
                className={`w-full font-bold py-4 px-6 rounded-xl transition-all duration-300 shadow-lg mb-4 ${
                  items.length > 0 
                    ? 'bg-amber-500 hover:bg-amber-600 text-white transform hover:scale-105' 
                    : 'bg-amber-200 text-amber-400 cursor-not-allowed'
                }`}
                disabled={items.length === 0}
              >
                {items.length > 0 ? 'បញ្ជាទិញឥវ៉ាន់' : 'កន្ត្រកទទេ'}
              </button>

              <Link 
                to="/menu" 
                className="w-full border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 text-center block"
              >
                បន្តទិញឥវ៉ាន់
              </Link>

              {/* Cart Summary */}
              {items.length > 0 && (
                <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
                  <h3 className="font-semibold text-amber-800 mb-2">សង្ខេបកន្ត្រក</h3>
                  <div className="space-y-1 text-sm text-amber-600">
                    <div className="flex justify-between">
                      <span>ចំនួនឥវ៉ាន់:</span>
                      <span>{items.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ចំនួនសរុប:</span>
                      <span>{itemCount}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Form Modal */}
      {showCheckoutForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-amber-800">បំពេញព័ត៌មានបញ្ជាទិញ</h2>
              <button 
                onClick={closeCheckoutForm}
                className="text-amber-600 hover:text-amber-800 transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              {/* Phone Number */}
              <div>
                <label className="block text-sm font-medium text-amber-700 mb-2">
                  លេខទូរស៍ព្ទ *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200"
                  placeholder="បញ្ចូលលេខទូរស៍ព្ទរបស់អ្នក"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-amber-700 mb-2">
                  ទីតាំង *
                </label>
                <textarea
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                  rows="3"
                  className="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200"
                  placeholder="បញ្ចូលអាសយដ្ឋាន ឬទីតាំងដែលអ្នកចង់អោយយើងដឹកជញ្ជូន"
                />
              </div>

              {/* Additional Notes */}
              <div>
                <label className="block text-sm font-medium text-amber-700 mb-2">
                  កំណត់សម្គាល់ (Optional)
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows="2"
                  className="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200"
                  placeholder="កំណត់សម្គាល់បន្ថែម..."
                />
              </div>

              {/* Order Summary in Modal */}
              <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                <h3 className="font-semibold text-amber-800 mb-3">សង្ខេបការបញ្ជាទិញ</h3>
                <div className="space-y-2 text-sm">
                  {items.map(item => (
                    <div key={item.id} className="flex justify-between">
                      <span className="text-amber-700">
                        {item.name} x {item.quantity}
                      </span>
                      <span className="font-semibold text-amber-800">
                        ${((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                      </span>
                    </div>
                  ))}
                  <div className="border-t border-amber-200 pt-2">
                    <div className="flex justify-between font-semibold text-amber-900">
                      <span>សរុប:</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={closeCheckoutForm}
                  className="flex-1 bg-amber-200 hover:bg-amber-300 text-amber-700 font-bold py-3 px-4 rounded-xl transition-all duration-300"
                >
                  ត្រឡប់ក្រោយ
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105"
                >
                  បន្តទៅទូទាត់
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QR Code Payment Modal */}
      {showQRCode && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-amber-800">ទូទាត់តាមរយៈ QR Code</h2>
              <button 
                onClick={closeQRCodeModal}
                className="text-amber-600 hover:text-amber-800 transition-colors duration-200"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="text-center">
              {/* QR Code Image */}
              <div className="bg-gray-100 p-4 rounded-lg mb-4">
                <img 
                  src={"/img/aba-qr.jpg" }
                  alt="QR Code for Payment" 
                  className="w-64 h-64 mx-auto"
                />
              </div>

              {/* Payment Instructions */}
              <div className="space-y-3 mb-6">
                <p className="text-amber-700 font-semibold">
                  សរុបចំនួនទឹកប្រាក់: <span className="text-amber-900">${total.toFixed(2)}</span>
                </p>
                <p className="text-sm text-amber-600">
                  សូមស្កេន QR Code ខាងលើដើម្បីទូទាត់តាមរយៈ ABA Pay ឬកម្មវិធីទូទាត់ផ្សេងៗ
                </p>
              </div>

              {/* Order Summary */}
              <div className="bg-amber-50 rounded-lg p-4 border border-amber-200 mb-6">
                <h3 className="font-semibold text-amber-800 mb-2">សង្ខេបការបញ្ជាទិញ</h3>
                <div className="text-sm text-amber-700 space-y-1">
                  <p><strong>ទីតាំង:</strong> {formData.location}</p>
                  <p><strong>លេខទូរស៍ព្ទ:</strong> {formData.phone}</p>
                  {formData.notes && <p><strong>កំណត់សម្គាល់:</strong> {formData.notes}</p>}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button
                  onClick={closeQRCodeModal}
                  className="flex-1 bg-amber-200 hover:bg-amber-300 text-amber-700 font-bold py-3 px-4 rounded-xl transition-all duration-300"
                >
                  បោះបង់
                </button>
                <button
                  onClick={handlePaymentConfirmed}
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105"
                >
                  ខ្ញុំបានទូទាត់រួច
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;