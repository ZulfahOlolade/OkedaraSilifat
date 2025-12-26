import "./Dashboardlayout.css"
import Dashboard from '../dashboard/Dashboard'
import Sidebar from '../common/sidebar/Sidebar'
import Rightbar from "../common/rightbar/Rightbar"

const Dashboardlayout = () => {
    return (
        <div className='LayoutContainer'>
          <Rightbar/> 
            <Dashboard />
            <Sidebar/>
        </div>
    )
}

export default Dashboardlayout