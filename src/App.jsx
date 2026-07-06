import './App.css'
import Home from './Home'
import Sidebar from './Components/Sidebar'
import Cars from './Components/Cars/index'
import Company from './Components/Company/index'
import CarsAdd from './Components/Cars/CarsAdd'
import CarsEdit from './Components/Cars/CarsEdit'
import CarsView from './Components/Cars/CarsView'
import CompanyAdd from './Components/Company/CompanyAdd'
import CompanyEdit from './Components/Company/CompanyEdit'
import CompanyView from './Components/Company/CompanyView'
import PageNotFound from './PageNotFound'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Router>
      <div className="flex">
        
        <Sidebar />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cars" element={<Cars />}/>
            <Route path="/cars/carsadd" element={<CarsAdd/>}/>
            <Route path="/cars/carsedit/:id" element={<CarsEdit/>}/>
            <Route path="/cars/carsview/:id" element={<CarsView/>}/>         
            <Route path="/company" element={<Company />}/>
            <Route path="/company/companyadd" element={<CompanyAdd/>}/>
            <Route path="/company/companyedit/:id" element={<CompanyEdit/>}/>
            <Route path="/company/companyview/:id" element={<CompanyView/>}/> 
            <Route path="*" element={<PageNotFound/>}/>    
          </Routes>
        </div>
      </div>
    </Router>
  )
}
export default App
