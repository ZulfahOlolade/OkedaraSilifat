import "./Collectionlayout.css"
import Sidebar from '../common/sidebar/Sidebar'
import Collections from "../collections/Collections"
import Rightbar from "../common/rightbar/Rightbar"

const Collectionlayout = () => {
    return (
        <div className="CollectionnContainer">
          <Sidebar />
          <Collections />
          <Rightbar />
        </div>
    )
}

export default Collectionlayout