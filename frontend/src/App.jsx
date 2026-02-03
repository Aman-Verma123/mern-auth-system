import React from 'react'
import './App.css'
import {Routes,Route} from 'react-router-dom'
import Home from './components/home/home.jsx'
import Login from './components/login/login.jsx'
import SignUp from './components/signIn/sign.jsx'
import About from './components/about/about.jsx'
import Profile from './components/profile/profile.jsx'
import Navbar from './components/navbar/navbar.jsx'
import AllUsers from './components/allUsers/allUsers.jsx'
import UserEdit from './components/UserEdit/userEdit.jsx'
import Footer from './components/footer/footer.jsx'

const App = () => {
  return (
    <>
    <div className="app">
      
    <Navbar />
    {/* <div>App Component</div> */}
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/sign' element={<SignUp/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/profile/:id' element={<Profile/>}/>
      <Route path='/allusers' element={<AllUsers/>}/>
      <Route path='/edituser/:id' element={<UserEdit/>}/>
      <Route path='*' element={<div>404 Not Found</div>}/>
    </Routes> 
    <Footer />
    </div>
    </>
  )}
export default App