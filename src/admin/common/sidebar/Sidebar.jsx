import './Sidebar.css'
import Data from "../../../admin/common/sidebar/data/Data"
import { Link } from 'react-router-dom'
// import LogoutIcon from '../../../assets/LogoutIcon.png'
import logo from "../../../assets/StandardCollection10.png"

const Sidebar = () => {
    return (
        <div className='boxContainer'>
            <img src={logo} alt="logoImage" className='PICTURELOGO' />
            <div className='bar' style={{ display: 'none' }}>
                {/* <MenuIcon /> */}
            </div>
            {Data.map((item) => {
                return (
                    <div key={item.id} className='InnerElement'>
                        <div className='sidebar'>
                            <Link to={item.path} className='new'>
                                <img src={item.icon} alt="icon-image" />
                                <div>{item.heading}</div >
                            </Link>

                            <Link>
                            </Link>
                        </div>
                    </div>

                )

            })}
            {/* <div className='logoutandIcon'>
                <img src={LogoutIcon} alt="LogoutIcon" className='LogoutIcon' />
                <h3>Logout</h3>
            </div> */}
        </div>
    )
}

export default Sidebar