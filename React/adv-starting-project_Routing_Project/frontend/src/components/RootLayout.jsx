import React from 'react'
import MainNavigation from './MainNavigation';
import { Navigate, Outlet, useNavigation } from 'react-router-dom';

export default function RootLayout() {

const navigation=useNavigation();

  return (
    <>
    <MainNavigation/>
    <main>
        {navigation.state ==='loading' && <p>Loading...</p>}
     <Outlet/>
    </main>
    </>
  )
}
