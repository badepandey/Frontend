import GiftStores from "./GiftStores";
import LatestCollections from "./LatestCollections";
import MensJewellary from "./MensJewellary";
import MoreAtGiva from "./MoreAtGiva";
import ShopbyCatagory from "./ShopbyCatagory";

const Navbar = () => {
  return (
    <>
      <div className="navbar d-inline-flex p-2 navbar sticky-xl-top">
        <nav class="navbar navbar-expand-lg bg-body-tertiary  nav nav-underline ">
          <div class="container-fluid">
            <div class="navbar navbar-expand-lg bg-body-tertiary  " id="navbarSupportedContent">
              <ul class="navbar-nav ">
                
                <ShopbyCatagory/>

                <li class="nav-item">
                  <a class="nav-link" href="#">
                    Gold With Lab Diomonds
                  </a>
                </li>

                <li class="nav-item">
                  <a class="nav-link" href="#">
                    GIVA Gifts Cards
                  </a>
                </li>

               <GiftStores/>

                <MensJewellary/>

                <LatestCollections/>

                <MoreAtGiva/>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
