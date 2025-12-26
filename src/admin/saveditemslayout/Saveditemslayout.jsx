import "./Saveditemslayout.css"
import Rightbar from '../common/rightbar/Rightbar'
import Sidebar from '../common/sidebar/Sidebar'
import Saveditemss from "../saveditemss/Saveditemss"


const Saveditemslayout = () => {
    return (
        <div className='SaveditemslayoutContainer'>
            <Rightbar />
            <Saveditemss />
            <Sidebar />
        </div>
    )
}

export default Saveditemslayout
