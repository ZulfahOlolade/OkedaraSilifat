import Rightbar from "../common/rightbar/Rightbar"
import Sidebar from "../common/sidebar/Sidebar"
import Wallet from "../wallet/Wallet"
import "./Walletlayout.css"

const Walletlayout = () => {
    return (
        <div className='WalletLayoutContainer'>
            <Wallet />
            <Sidebar />
            <Rightbar/>
        </div>
    )
}

export default Walletlayout