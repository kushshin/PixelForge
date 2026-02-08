import React from 'react'
import Navbars from '../Components/Navbars'
import {Outlet} from 'react-router-dom'
import Footer from '../Components/Footer'

function HomeLayout() {
  return (
    <div>
        <Navbars/>
        <main>
        <Outlet/>
        </main>
        <Footer/>
    </div>
  )
}

export default HomeLayout