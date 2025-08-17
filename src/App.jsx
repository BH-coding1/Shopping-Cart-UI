import { useEffect,useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './components/header'
import {Route,Routes} from 'react-router'
import ProductList from './components/ProductLists'
function App() {

  return (
    <>
    <Header />
    <div className='min-h-screen bg-gray-100 p-6'>
      <h1 className='text-3xl font-bold mb-6'>
        Product Catelog 
            
      </h1>
  
      <ProductList />
    </div>
    </>
  )
}

export default App
