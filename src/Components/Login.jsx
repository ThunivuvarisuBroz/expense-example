import React, { useState } from 'react'
import '../App.css';
// import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';


function Login() {
  const[pass,showpass]=useState(false);
  const [logindata,setlogindata]=useState({username:'',password:''});
  const navigate=useNavigate();

  function handleData(e){
    const {name,value}=e.target;
    setlogindata((logindata)=>({...logindata,[name]:value}));
  }

  function handleLogin(e){
    e.preventDefault();
    console.log(logindata);
    // navigate('/home');
    
  }

  function navi(){
    navigate('/home')
  }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center back-login-img px-4">
        <div className="w-full max-w-md bg-white/10 backdrop-blur-sm rounded-2xl shadow-lg p-6 sm:p-8">
          <h2 className="text-2xl font-semibold text-center text-white mb-6">
            Login arun welcome to our site
          </h2>
          <form className="space-y-4" onSubmit={handleLogin}>
            <label className="text-white">Username</label>
            <input
              type="email"
              name='username'
              placeholder="Email"
              value={logindata.username}
              className="w-full px-4 py-3 rounded-xl border  border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              onChange={handleData}
            />
            <label className="text-white">Password</label>
            <div className="relative">
  <input
    type={pass?"text":"password"}
    placeholder="Password"
    name='password'
    value={logindata.password}
    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-white focus:outline-none focus:ring-2 focus:ring-indigo-300 pr-10"
    onChange={handleData}
  />
  <span className="absolute inset-y-0 right-4  text-2xl  flex items-center cursor-pointer text-slate-400" onClick={()=>showpass(!pass)}>
   {pass?'🙉':'🙈'}
  </span>
</div>

            <button
              type="button" onClick={navi}
              className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
            >
              Sign in
            </button>

           
          
          </form>
          <p className="flex items-center justify-center text-white my-4">
  <span className="flex-grow  border-t border-gray-300"></span>
  <span className="px-3 text-sm text-gray-300">other option to sign in</span>
  <span className="flex-grow border-t border-gray-300"></span>
</p>

            <button
              type="button"
              className="w-full py-3 rounded-xl border border-slate-300 flex items-center justify-center gap-2 bg-white/10 hover:bg-slate-100 transition mt-3 text-white hover:text-slate-700"
            >
              {/* <img
                src="https://developers.google.com/identity/images/g-logo.png"
                alt="Google"
                className="w-5 h-5"
              /> */}
              <svg width="25px" height="25px" viewBox="-0.5 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" fill="#000000"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <title>Google-color</title> <desc>Created with Sketch.</desc> <defs> </defs> <g id="Icons" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd"> <g id="Color-" transform="translate(-401.000000, -860.000000)"> <g id="Google" transform="translate(401.000000, 860.000000)"> <path d="M9.82727273,24 C9.82727273,22.4757333 10.0804318,21.0144 10.5322727,19.6437333 L2.62345455,13.6042667 C1.08206818,16.7338667 0.213636364,20.2602667 0.213636364,24 C0.213636364,27.7365333 1.081,31.2608 2.62025,34.3882667 L10.5247955,28.3370667 C10.0772273,26.9728 9.82727273,25.5168 9.82727273,24" id="Fill-1" fill="#FBBC05"> </path> <path d="M23.7136364,10.1333333 C27.025,10.1333333 30.0159091,11.3066667 32.3659091,13.2266667 L39.2022727,6.4 C35.0363636,2.77333333 29.6954545,0.533333333 23.7136364,0.533333333 C14.4268636,0.533333333 6.44540909,5.84426667 2.62345455,13.6042667 L10.5322727,19.6437333 C12.3545909,14.112 17.5491591,10.1333333 23.7136364,10.1333333" id="Fill-2" fill="#EB4335"> </path> <path d="M23.7136364,37.8666667 C17.5491591,37.8666667 12.3545909,33.888 10.5322727,28.3562667 L2.62345455,34.3946667 C6.44540909,42.1557333 14.4268636,47.4666667 23.7136364,47.4666667 C29.4455,47.4666667 34.9177955,45.4314667 39.0249545,41.6181333 L31.5177727,35.8144 C29.3995682,37.1488 26.7323182,37.8666667 23.7136364,37.8666667" id="Fill-3" fill="#34A853"> </path> <path d="M46.1454545,24 C46.1454545,22.6133333 45.9318182,21.12 45.6113636,19.7333333 L23.7136364,19.7333333 L23.7136364,28.8 L36.3181818,28.8 C35.6879545,31.8912 33.9724545,34.2677333 31.5177727,35.8144 L39.0249545,41.6181333 C43.3393409,37.6138667 46.1454545,31.6490667 46.1454545,24" id="Fill-4" fill="#4285F4"> </path> </g> </g> </g> </g></svg>
              <span className=" font-medium">Sign in with Google</span>
            </button>
        </div>
      </div>
    </>
  );
}

export default Login;
