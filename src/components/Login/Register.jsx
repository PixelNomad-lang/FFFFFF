import React, { useState } from 'react';
import { FaGoogle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../../firebase'; // adjust path if needed

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [emailForReset, setEmailForReset] = useState("");
  const navigate = useNavigate(); // For redirecting

  const handleGoogleAuth = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      localStorage.setItem('authToken', user.accessToken);
      localStorage.setItem('username', user.displayName);
      alert('Google Login Successful!');
      navigate('/');
    } catch (err) {
      console.error(err);
      alert('Google Sign-In Failed');
    }
  };

  const handleAuth = async (e) => {
    e.preventDefault();
  
    const form = new FormData(e.target);
    const email = form.get("email");
    const password = form.get("password");
  
    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
    const url = isLogin ? `${API_BASE_URL}/api/auth/login` : `${API_BASE_URL}/api/auth/register`;
  
    const body = {
      email,
      password,
    };
  
    if (!isLogin) {
      body.firstName = form.get("firstName");
      body.lastName = form.get("lastName");
      body.address = form.get("address");
      body.confirmPassword = form.get("confirmPassword");
    }
  
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
  
      const data = await res.json();
  
      if (!res.ok) {
        alert(data.message || "Something went wrong!");
        return;
      }
  
      localStorage.setItem("authToken", data.token);
      localStorage.setItem("username", data.user?.name || data.user?.firstName);
      alert(isLogin ? "Login Successful!" : "Signup Successful!");
      navigate("/");
    } catch (err) {
      alert("Error occurred. Please try again.");
      console.error(err);
    }
  };

  // ✅ Forgot Password Form Submit
  const handleForgotPassword = async (e) => {
    e.preventDefault();

    const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
    const url = `${API_BASE_URL}/api/auth/forgot-password`;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailForReset }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Something went wrong!");
        return;
      }

      alert(data.message || "Password reset link sent!");
      setShowForgotPassword(false); // Hide forgot password form
      setEmailForReset(""); // Clear field
    } catch (err) {
      console.error(err);
      alert("Failed to send reset link!");
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: `url('/banner.png')` }}>
      <div className="bg-white shadow-2xl rounded-2xl overflow-hidden flex w-[900px]">
        
        {/* Left Side - Image */}
        <div className="w-1/2 flex items-center justify-center">
          <img src="/img2.jpg" alt="Auth Image" className="w-full h-full object-cover" />
        </div>

        {/* Right Side - Form */}
        <div className="w-1/2 p-8">
          {!showForgotPassword ? (
            <>
              <h2 className="text-3xl font-bold mb-6">{isLogin ? 'Login' : 'Sign Up'}</h2>

              {/* Google Auth Button */}
              <button
                onClick={handleGoogleAuth}
                className="flex items-center justify-center w-full py-2 mb-4 border rounded-lg shadow-md bg-white hover:bg-gray-100"
              >
                <FaGoogle className="mr-3" /> {isLogin ? 'Login with Google' : 'Sign Up with Google'}
              </button>

              <div className="flex items-center my-4">
                <div className="w-full h-px bg-gray-300"></div>
                <span className="px-2 text-gray-500">OR</span>
                <div className="w-full h-px bg-gray-300"></div>
              </div>

              <form onSubmit={handleAuth}>
                {!isLogin && (
                  <>
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      className="w-full mb-4 px-4 py-2 border rounded-lg"
                      required
                    />
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      className="w-full mb-4 px-4 py-2 border rounded-lg"
                      required
                    />
                    <input
                      type="text"
                      name="address"
                      placeholder="Address"
                      className="w-full mb-4 px-4 py-2 border rounded-lg"
                      required
                    />
                  </>
                )}

                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="w-full mb-4 px-4 py-2 border rounded-lg"
                  required
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  className="w-full mb-4 px-4 py-2 border rounded-lg"
                  required
                />

                {!isLogin && (
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    className="w-full mb-4 px-4 py-2 border rounded-lg"
                    required
                  />
                )}

                <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
                  {isLogin ? 'Login' : 'Sign Up'}
                </button>
              </form>

              {isLogin && (
                <div className="mt-2 text-right">
                  <button
                    onClick={() => setShowForgotPassword(true)}
                    className="text-sm text-blue-500 hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              <p className="mt-4 text-center">
                {isLogin ? "Don't have an account?" : 'Already have an account?'}
                <button onClick={() => setIsLogin(!isLogin)} className="text-blue-500 ml-1">
                  {isLogin ? 'Sign Up' : 'Login'}
                </button>
              </p>
            </>
          ) : (
            <>
              {/* Forgot Password Form */}
              <h2 className="text-2xl font-bold mb-6 text-center">Forgot Password</h2>
              <form onSubmit={handleForgotPassword}>
                <input
                  type="email"
                  placeholder="Enter your registered email"
                  className="w-full mb-4 px-4 py-2 border rounded-lg"
                  value={emailForReset}
                  onChange={(e) => setEmailForReset(e.target.value)}
                  required
                />

                <button
                  type="submit"
                  className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
                >
                  Send Reset Link
                </button>
              </form>

              <div className="mt-4 text-center">
                <button
                  onClick={() => setShowForgotPassword(false)}
                  className="text-sm text-gray-600 hover:underline"
                >
                  Back to Login
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
