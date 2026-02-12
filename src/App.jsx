import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbhar from './Components/Navbhar'
import Fotter from './Components/Fotter'
import HomePage from './Pages/HomePage'
import Aboutus from './Pages/Aboutus'
import ShopPage from './Pages/ShopPage'
import Contactus from './Pages/Contactus'
import Dashboard from './Pages/Dashboard'
import Orders from './Pages/Orders'
import MyProfile from './Pages/MyProfile'
import EditProfile from './Pages/EditProfile'
import Addresses from './Pages/Addresses'
import Login from './Pages/Login'
import Registration from './Pages/Registration'
import ResetPassword from './Pages/ResetPassword'
import Cart from './Components/Cart'
import Wishlist from './Components/Wishlist'
import ProductDetails from './Pages/Productdetails'
import Payment from './Pages/Payment'
import Billingdetails from './Pages/Billingdetails'
import Feature from './Pages/Feature'
import NotFound from './Pages/NotFound'
import Thankyou from './Pages/Thankyou'
import AdminPage from './Pages/Admin/AdminPage'

import AdminMainCategoryCreate from './Pages/Admin/AdminCategory/AdminMainCategoryCreate'
import AdminMainCategoryPage1 from './Pages/Admin/AdminCategory/AdminMainCategoryPage1'
import AdminMainCategoryUPDate from './Pages/Admin/AdminCategory/AdminMainCategoryUPDate'
// import AdminMainCategoryUpdate2 from './Pages/Admin/AdminCategory/AdminMainCategoryUpdate2'




export default function App() {
  return (
    <>
      <BrowserRouter>
        <Navbhar></Navbhar>
        <Routes>
          <Route path='' element={<HomePage></HomePage>}></Route>
          <Route path='/aboutus' element={<Aboutus></Aboutus>}></Route>
          <Route path='/shoppage' element={<ShopPage></ShopPage>}></Route>
          <Route path='/contactus' element={<Contactus></Contactus>}></Route>
          <Route path='/dashboard' element={<Dashboard></Dashboard>}></Route>
          <Route path='/myprofile' element={<MyProfile></MyProfile>}></Route>
          <Route path='/order' element={<Orders></Orders>}></Route>
          <Route path='/editprofile' element={<EditProfile></EditProfile>}></Route>
          <Route path='/address' element={<Addresses></Addresses>}></Route>
          <Route path='/login' element={<Login></Login>}></Route>
          <Route path='/registration' element={<Registration></Registration>}></Route>
          <Route path='/resetpassword' element={<ResetPassword></ResetPassword>}></Route>
          <Route path='/cart' element={<Cart></Cart>}></Route>
          <Route path='/wishlist' element={<Wishlist></Wishlist>}></Route>
          <Route path='/productlist' element={<ProductDetails></ProductDetails>}></Route>
          <Route path='/payment' element={<Payment></Payment>}></Route>
          <Route path='/billing' element={<Billingdetails></Billingdetails>}></Route>
          <Route path='/feature' element={<Feature></Feature>}></Route>
          <Route path='*' element={<NotFound></NotFound>}></Route>
          <Route path='/thankyou' element={<Thankyou></Thankyou>}></Route>
          <Route path='/admin' element={<AdminPage></AdminPage>}></Route>
          <Route path='/admin/maincategory' element={<AdminMainCategoryPage1></AdminMainCategoryPage1>}></Route>
          <Route path='/admin/AdminMaincategory/Create' element={<AdminMainCategoryCreate></AdminMainCategoryCreate>}></Route>
           {/* <Route path='/admin/AdminMaincategory/edit:id' element={<AdminMainCategoryUpdate2></AdminMainCategoryUpdate2>}></Route> */}
            <Route path='/admin/maincategory/Edit/:id' element={<AdminMainCategoryUPDate></AdminMainCategoryUPDate>}></Route>
        </Routes>
        <Fotter></Fotter>
      </BrowserRouter>
    </>
  )
}
