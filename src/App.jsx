import React from 'react'
import { RouterProvider } from 'react-router-dom'
import { routes } from './routing/Routes'
import Loader from './components/Loader'

const App = () => {
  return (
    <RouterProvider router={routes} fallbackElement={<Loader></Loader>}></RouterProvider>
  )
}

export default App