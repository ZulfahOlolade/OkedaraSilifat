import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Dashboard from './admin/dashboard/Dashboard'
import Dashboardlayout from './admin/layout/Dashboardlayout'
import Wallet from './admin/wallet/Wallet'
import Walletlayout from './admin/walletlayout/Walletlayout'
import Distributionlayout from './admin/distributionlayout/Distributionlayout'
import Saveditemslayout from './admin/saveditemslayout/Saveditemslayout'
import Saveditemss from './admin/saveditemss/Saveditemss'
import Distributionn from './admin/distributionn/Distributionn'


const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/' element={<Dashboardlayout />} />

           <Route path='/Saveditems' element={<Saveditemss />} />
          <Route path='Sav' element={<Saveditemslayout />} />

          <Route path='/distribution' element={<Distributionn />} />
          <Route path='/Distru' element={<Distributionlayout />} />

          {/* <Route path='/collections' element={<Collections />} />
          <Route path='/col' element={<Collectionlayout/>} /> */}

          <Route path='/wallet' element={<Wallet />} />
          <Route path='/Wall' element={<Walletlayout />} />

          {/* <Route path='/profile' element={<Profile />} />
          <Route path='/Pro' element={<Profilelayout />} />

          <Route path='/contactsupport' element={<Contactsupport/>} />
          <Route path='/Con' element={<Contactsupportlayout/>} /> */}


        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App