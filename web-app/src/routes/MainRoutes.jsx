import React from 'react'
import {Navigate, Route,Routes} from 'react-router-dom'
import { loginTokenKey } from '../utils/helperFunction'
import SignIn from '../pages/user/SignIn'
import SignUp from '../pages/user/SignUp'
import Profile from '../pages/user/Profile'
import AllBlog from '../pages/blog/AllBlog'
import MyAllBlogs from '../pages/user/MyAllBlogs'
import AddOrUpdateBlog from '../pages/user/AddOrUpdateBlog'

function PrivateRoute({ children }) {
  const auth = localStorage.getItem(loginTokenKey);
  return auth ? children : <Navigate to="/" />;
}

function PublicRoute({ children }) {
  const auth = localStorage.getItem(loginTokenKey);
  return !auth ? children : <Navigate to="/profile" />;
}

export default function MainRoutes() {
 

  return (
    <Routes>
      <Route path='/' element={<PublicRoute><SignIn/></PublicRoute> }/>
      <Route path='/register' element={<PublicRoute><SignUp/></PublicRoute>}/>
      <Route path='/profile' element={<PrivateRoute><Profile/></PrivateRoute>}/>
      <Route path='/all-blog' element={<PrivateRoute><AllBlog/></PrivateRoute>}/>
      <Route path='/my-all-blog' element={<PrivateRoute><MyAllBlogs/></PrivateRoute>}/>
      <Route path='/create-blog' element={<PrivateRoute><AddOrUpdateBlog/></PrivateRoute>}/>
      <Route path='/edit-blog' element={<PrivateRoute><AddOrUpdateBlog/></PrivateRoute>}/>
    </Routes>
  )
}
