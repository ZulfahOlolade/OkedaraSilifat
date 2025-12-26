import Rightbar from "../common/rightbar/Rightbar"
import Sidebar from "../common/sidebar/Sidebar"
import Distributionn from "../distributionn/Distributionn"
import "./Distributionlayout.css"



const Distributionlayout = () => {
    return (
        <div className="DistributionContainer">
           <Sidebar />
           <Distributionn />
           <Rightbar />
        </div>
    )
}

export default Distributionlayout