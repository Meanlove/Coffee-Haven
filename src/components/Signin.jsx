// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import Swal from 'sweetalert2';
// import { useAuth } from '../contexts/AuthContext';

// const Signin = () => {
//   const navigate = useNavigate();
//   const { login } = useAuth();
//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//     name: '',
//     phone: ''
//   });
//   const [isLoginMode, setIsLoginMode] = useState(true);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     if (isLoginMode) {
//       // Login logic
//       const existingUser = localStorage.getItem('user');
//       if (existingUser) {
//         const userData = JSON.parse(existingUser);
//         if (userData.email === formData.email && userData.password === formData.password) {
//           login(userData); // ប្រើ login function ពី AuthContext
//           Swal.fire({
//             title: 'ជោគជ័យ!',
//             text: 'អ្នកបានចូលគណនីដោយជោគជ័យ',
//             icon: 'success',
//             draggable: true,
//             confirmButtonText: 'យល់ព្រម',
//             background: '#fefce8',
//             color: '#92400e',
//             confirmButtonColor: '#d97706'
//           }).then(() => {
//             navigate('/');
//           });
//         } else {
//           Swal.fire({
//             title: 'កំហុស!',
//             text: 'អ៊ីមែល ឬលេខសំងាត់មិនត្រឹមត្រូវ',
//             icon: 'error',
//             draggable: true,
//             confirmButtonText: 'យល់ព្រម',
//             background: '#fefce8',
//             color: '#92400e',
//             confirmButtonColor: '#d97706'
//           });
//         }
//       } else {
//         Swal.fire({
//           title: 'កំហុស!',
//           text: 'មិនមានគណនីនេះទេ។ សូមចុះឈ្មោះថ្មី',
//           icon: 'error',
//           draggable: true,
//           confirmButtonText: 'យល់ព្រម',
//           background: '#fefce8',
//           color: '#92400e',
//           confirmButtonColor: '#d97706'
//         });
//       }
//     } else {
//       // Register logic
//       if (!formData.name || !formData.email || !formData.password || !formData.phone) {
//         Swal.fire({
//           title: 'កំហុស!',
//           text: 'សូមបំពេញព័ត៌មានទាំងអស់',
//           icon: 'error',
//           draggable: true,
//           confirmButtonText: 'យល់ព្រម',
//           background: '#fefce8',
//           color: '#92400e',
//           confirmButtonColor: '#d97706'
//         });
//         return;
//       }

//       const userData = {
//         name: formData.name,
//         email: formData.email,
//         phone: formData.phone,
//         password: formData.password,
//         profilePicture: null
//       };

//       login(userData); // ប្រើ login function ពី AuthContext
      
//       Swal.fire({
//         title: 'ជោគជ័យ!',
//         text: 'អ្នកបានចុះឈ្មោះគណនីដោយជោគជ័យ',
//         icon: 'success',
//         draggable: true,
//         confirmButtonText: 'យល់ព្រម',
//         background: '#fefce8',
//         color: '#92400e',
//         confirmButtonColor: '#d97706'
//       }).then(() => {
//         navigate('/');
//       });
//     }
//   };

//   const toggleMode = () => {
//     setIsLoginMode(!isLoginMode);
//     setFormData({
//       email: '',
//       password: '',
//       name: '',
//       phone: ''
//     });
//   };

//   return (
//     <div style={{ fontFamily: "Metal, cursive" }} className="min-h-screen bg-amber-50 pt-20">
//       <div className="max-w-md mx-auto px-4 py-8">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold text-amber-900 mb-2">
//             {isLoginMode ? 'ចូលគណនី' : 'ចុះឈ្មោះគណនី'}
//           </h1>
//           <p className="text-amber-600">
//             {isLoginMode ? 'សូមចូលគណនីរបស់អ្នក' : 'បង្កើតគណនីថ្មី'}
//           </p>
//         </div>

//         {/* Form */}
//         <div className="bg-white rounded-2xl shadow-lg p-6">
//           <form onSubmit={handleSubmit} className="space-y-4">
//             {/* Name Field (Only for Register) */}
//             {!isLoginMode && (
//               <div>
//                 <label className="block text-sm font-medium text-amber-700 mb-2">
//                   ឈ្មោះ *
//                 </label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleInputChange}
//                   required={!isLoginMode}
//                   className="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200"
//                   placeholder="បញ្ចូលឈ្មោះរបស់អ្នក"
//                 />
//               </div>
//             )}

//             {/* Email Field */}
//             <div>
//               <label className="block text-sm font-medium text-amber-700 mb-2">
//                 អ៊ីមែល *
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleInputChange}
//                 required
//                 className="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200"
//                 placeholder="បញ្ចូលអ៊ីមែលរបស់អ្នក"
//               />
//             </div>

//             {/* Phone Field (Only for Register) */}
//             {!isLoginMode && (
//               <div>
//                 <label className="block text-sm font-medium text-amber-700 mb-2">
//                   លេខទូរស៍ព្ទ *
//                 </label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleInputChange}
//                   required={!isLoginMode}
//                   className="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200"
//                   placeholder="បញ្ចូលលេខទូរស៍ព្ទរបស់អ្នក"
//                 />
//               </div>
//             )}

//             {/* Password Field */}
//             <div>
//               <label className="block text-sm font-medium text-amber-700 mb-2">
//                 លេខសំងាត់ *
//               </label>
//               <input
//                 type="password"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleInputChange}
//                 required
//                 className="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200"
//                 placeholder="បញ្ចូលលេខសំងាត់របស់អ្នក"
//               />
//             </div>

//             {/* Submit Button */}
//             <button
//               type="submit"
//               className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 transform hover:scale-105"
//             >
//               {isLoginMode ? 'ចូលគណនី' : 'ចុះឈ្មោះ'}
//             </button>

//             {/* Toggle Mode */}
//             <div className="text-center">
//               <button
//                 type="button"
//                 onClick={toggleMode}
//                 className="text-amber-600 hover:text-amber-800 transition-colors duration-200 text-sm"
//               >
//                 {isLoginMode 
//                   ? 'មិនទាន់មានគណនី? ចុះឈ្មោះថ្មី' 
//                   : 'មានគណនីរួចហើយ? ចូលគណនី'
//                 }
//               </button>
//             </div>

//             {/* Back to Home */}
//             <div className="text-center pt-4 border-t border-amber-200">
//               <Link 
//                 to="/" 
//                 className="text-amber-600 hover:text-amber-800 transition-colors duration-200 text-sm"
//               >
//                 ← ត្រឡប់ទៅទំព័រដើម
//               </Link>
//             </div>
//           </form>
//         </div>

//         {/* Demo Account Info */}
//         <div className="mt-6 bg-amber-100 rounded-lg p-4 border border-amber-200">
//           <h3 className="font-semibold text-amber-800 mb-2">ព័ត៌មានគណនីសាកល្បង:</h3>
//           <div className="text-sm text-amber-700 space-y-1">
//             <p><strong>អ៊ីមែល:</strong> user@example.com</p>
//             <p><strong>លេខសំងាត់:</strong> 123456</p>
//             <p className="text-xs text-amber-600">* ចុះឈ្មោះថ្មី ឬប្រើគណនីសាកល្បង</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Signin;