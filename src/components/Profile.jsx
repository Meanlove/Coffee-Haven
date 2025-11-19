import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2"; // Import SweetAlert2

const Profile = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const navigate = useNavigate();

  // Load user data on component mount
  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      const userObj = JSON.parse(userData);
      setUser(userObj);
      setFormData({
        name: userObj.name || "",
        email: userObj.email || "",
        phone: userObj.phone || "",
        address: userObj.address || "",
      });
    } else {
      // Redirect to home if not logged in
      navigate("/");
    }
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();

    const updatedUser = {
      ...user,
      ...formData,
      updatedAt: new Date().toISOString(),
    };

    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setIsEditing(false);

    // Show success message with SweetAlert
    Swal.fire({
      title: "ជោគជ័យ!",
      text: "ប្រវត្តិរូបបានធ្វើបច្ចុប្បន្នភាពដោយជោគជ័យ!",
      icon: "success",
      confirmButtonText: "យល់ព្រម",
      confirmButtonColor: "#d97706",
      background: "#fefce8",
      iconColor: "#65a30d",
      timer: 3000,
      timerProgressBar: true,
    });
  };

  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Show loading alert
      Swal.fire({
        title: "កំពុងផ្ទុក...",
        text: "កំពុងដំណើរការរូបភាព",
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        }
      });

      const reader = new FileReader();
      reader.onload = (e) => {
        const updatedUser = {
          ...user,
          profilePicture: e.target.result,
        };
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));
        
        // Close loading and show success
        Swal.fire({
          title: "ជោគជ័យ!",
          text: "រូបភាពត្រូវបានផ្លាស់ប្តូរដោយជោគជ័យ",
          icon: "success",
          confirmButtonText: "យល់ព្រម",
          confirmButtonColor: "#d97706",
          background: "#fefce8",
          iconColor: "#65a30d",
          timer: 3000,
          timerProgressBar: true,
        });
      };
      
      reader.onerror = () => {
        Swal.fire({
          title: "មានបញ្ហា!",
          text: "❌ មិនអាចផ្ទុករូបភាពបានទេ",
          icon: "error",
          confirmButtonText: "យល់ព្រម",
          confirmButtonColor: "#dc2626",
        });
      };
      
      reader.readAsDataURL(file);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-amber-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔒</div>
          <p className="text-amber-600 text-lg">
            Please log in to view your profile
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "Metal, cursive" }} className="min-h-screen bg-amber-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-amber-900 mb-2">
            គណនីរបស់ខ្ញុំ
          </h1>
          <p className="text-amber-600">
            Manage your profile and account settings
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              {/* Profile Picture */}
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <div className="w-32 h-32 bg-amber-500 rounded-full flex items-center justify-center text-white text-4xl font-bold mx-auto mb-4 overflow-hidden">
                    {user.profilePicture ? (
                      <img
                        src={user.profilePicture}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      user.name?.charAt(0) || "U"
                    )}
                  </div>
                  <label className="absolute bottom-2 right-2 bg-amber-600 text-white p-2 rounded-full cursor-pointer hover:bg-amber-700 transition-colors">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleProfilePictureChange}
                    />
                  </label>
                </div>
                <h2 className="text-xl font-bold text-amber-900">
                  {user.name}
                </h2>
                <p className="text-amber-600">{user.email}</p>
              </div>

              {/* Navigation */}
              <nav className="space-y-2">
                <button
                  onClick={() => setIsEditing(true)}
                  className="w-full text-left px-4 py-3 text-amber-700 bg-amber-100 rounded-lg hover:bg-amber-200 transition-colors flex items-center space-x-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                  <span>Edit Profile</span>
                </button>

                <button
                  onClick={() => navigate("/order-history")}
                  className="w-full text-left px-4 py-3 text-amber-700 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors flex items-center space-x-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                  <span>Order History</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Profile Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              {isEditing ? (
                // Edit Form
                <form onSubmit={handleSaveProfile}>
                  <h2 className="text-2xl font-bold text-amber-800 mb-6">
                    Edit Profile
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-amber-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-amber-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-amber-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-amber-700 mb-2">
                        Address
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-6 py-2 border border-amber-500 text-amber-500 rounded-lg hover:bg-amber-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors"
                    >
                      Save Changes
                    </button>
                  </div>
                </form>
              ) : (
                // View Mode
                <div>
                  <h2 className="text-2xl font-bold text-amber-800 mb-6">
                    Profile Information
                  </h2>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-amber-100">
                      <span className="font-semibold text-amber-700">
                        Full Name:
                      </span>
                      <span className="text-amber-900">{user.name}</span>
                    </div>

                    <div className="flex justify-between items-center py-3 border-b border-amber-100">
                      <span className="font-semibold text-amber-700">
                        Email:
                      </span>
                      <span className="text-amber-900">{user.email}</span>
                    </div>

                    <div className="flex justify-between items-center py-3 border-b border-amber-100">
                      <span className="font-semibold text-amber-700">
                        Phone Number:
                      </span>
                      <span className="text-amber-900">
                        {user.phone || "Not provided"}
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-3 border-b border-amber-100">
                      <span className="font-semibold text-amber-700">
                        Address:
                      </span>
                      <span className="text-amber-900">
                        {user.address || "Not provided"}
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-3 border-b border-amber-100">
                      <span className="font-semibold text-amber-700">
                        Member Since:
                      </span>
                      <span className="text-amber-900">
                        {user.createdAt
                          ? new Date(user.createdAt).toLocaleDateString("km-KH")
                          : "Recently"}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;