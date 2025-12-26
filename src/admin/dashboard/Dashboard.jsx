import "./Dashboard.css"
import Box from '@mui/material/Box';
import Img1 from '../../assets/Img1.png'
import Img2 from '../../assets/Img2.png'
import Img3 from '../../assets/Img3.png'
import Img4 from '../../assets/Img4.png'
import Img5 from '../../assets/Img5.png'
import Img6 from '../../assets/Img6.png'
import Vector1 from '../../assets/Vector1.png'
import Vector2 from '../../assets/Vector2.png'
import Vector3 from '../../assets/Vector3.png'
import Group78 from '../../assets/Group78.png'


const Dashboard = () => {
    return (
            <div className='dashboardContainer'>
                <div className='FirstSection'>
                    <h4> Hello</h4>
                    <p> Zulfah </p>
                    {/* <AccountCirle /> */}
                    <input type="Search" placeholder='Search items' className='searcheng' />
                    <a href="#" className="button"> Search </a>
                </div>
                <div className='SecondSetion'>
        <Box className='Box01' >
          {/* <Share /> */}
          <img src={Vector1} alt="Vector1" className='Vector1' />
          <h3 className='h3secondSection1'>Distribution</h3>
        </Box>
        <Box className='Box02' >
          {/* <ShoppingBag /> */}
          <img src={Vector2} alt="Vector2" className='Vector2' />
          <h3 className='h3secondSection2' >Order</h3>
        </Box>
        <Box className='Box03'>
          {/* <ConnectWithoutContactSharp /> */}
          <img src={Vector3} alt="Vector3" className='Vector3' />
          <h3 className='h3secondSection3'>Connect with Stylists</h3>
        </Box>
      </div>

      <div >
        <div className='LatestTrend'>
          <h5 >Latest Trends In Stocks</h5>
        </div>
        <Box className='BoxSection' sx={{ py: 3 }}>
          <div className='cardBox'>
            <div className="card1">
              <img src={Img1} alt="Fabric Image" className="card-image1" />
              <div className="car-content1">
                <div className="card-title1">
                  <h3>Thick Vintage</h3>
                  <h3 >N7500</h3>
                </div>
                <div className='card-text1'>
                  <img src={Group78} alt="Group78" />
                  <p className="card-text1">
                    40 units in stock
                  </p>
                </div>
                <a href="#" className="card-button1">Add to cart</a>
              </div>
            </div>
          </div>

          <div className='cardBox'>
            <div className="card2">
              <img src={Img2} alt="Beans and Plantain" className="card-image2" />
              <div className="card-content2">
                <div className="card-title2">
                  <h3>Thick Vintage</h3>
                  <h3 >N3600</h3>
                </div>
                <p className="card-text2">
                  <img src={Group78} alt="Group78" />
                  40 units in stock              </p>
                <a href="#" className="card-button2">Add to cart</a>
              </div>
            </div>
          </div>

          <div className='cardBox'>
            <div className="card3">
              <img src={Img3} alt="Beans and Plantain" className="card-image3" />
              <div className="card-content3">
                <div className="card-title3">
                  <h3>Thick Vintage</h3>
                  <h3 >N5200</h3>
                </div>
                <p className="card-text3">
                  <img src={Group78} alt="Group78" />
                  40 units in stock              </p>
                <a href="#" className="card-button3">Add to cart</a>
              </div>
            </div>
          </div>
        </Box>
      </div>
      <div >
        <Box className='BoxSection2' sx={{ py: 3 }}>
          <div className='cardBox'>
            <div className="card1">
              <img src={Img4} alt="Beans and Plantain" className="card-image4" />
              <div className="card-content1">
                <div className="card-title1">
                  <h3>Thick Vintage</h3>
                  <h3 >N3000</h3>
                </div>
                <p className="card-text1">
                  <img src={Group78} alt="Group78" />
                  40 units in stock  </p>
                <a href="#" className="card-button1">Add to cart</a>
              </div>
            </div>
          </div>

          <div className='cardBox'>
            <div className="card2">
              <img src={Img5} alt="Beans and Plantain" className="card-image5" />
              <div className="card-content2">
                <div className="card-title2">
                  <h3>Thick Vintage</h3>
                  <h3 >N5800</h3>
                </div>
                <p className="card-text2">
                  <img src={Group78} alt="Group78" />
                  40 units in stock              </p>
                <a href="#" className="card-button2">Add to cart</a>
              </div>
            </div>
          </div>

          <div className='cardBox'>
            <div className="card3">
              <img src={Img6} alt="Beans and Plantain" className="card-image6" />
              <div className="card-content3">
                <div className="card-title3">
                  <h3>Thick Vintage</h3>
                  <h3 >N4300</h3>
                </div>
                <p className="card-text3">
                  <img src={Group78} alt="Group78" />
                  40 units in stock              </p>
                <a href="#" className="card-button3">Add to cart</a>
              </div>
            </div>
          </div>
        </Box>
      </div>

    </div>
    )
}

export default Dashboard