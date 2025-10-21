import React from 'react'
import Dashboard from "./component/HomePage/Dashboard"
import { useLoadingWithRefresh } from './utils/userLoadingWithRefresh';
import GoogleAuthPage from './component/Authentication/GoogleAuthPage';
import { Route, Routes } from 'react-router';

const App = () => {
  const {loading,user} = useLoadingWithRefresh();
  if(loading){
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <div className="text-white">Loading...</div>
      </div>
    );
  }
  return (
    <Routes>
      <Route path="/" element={<Dashboard user={user}/>} />
      <Route path="/login" element={<GoogleAuthPage/>} />
      {/* <Route path="/login" element={<GoogleAuthPage/>} /> */}
    </Routes>
  )
}

export default App