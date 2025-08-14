import Giva from "./Giva";
import Search from "./Search";
import Carts from "./Carts";
import Slide from "./Slide";
import Navbar from "./Navbar";
import Images from "./Images"
import Images2 from "./Images2"
import "../App.css"
import Carousel from "./Carousel";
import Cards from "./Cards";
import Images3 from "./Images3";
<Carts></Carts>
const Header = () => {
  return (
    <>
    <Slide/>
      <div class="container text-center  ">
        <div class="row d-flex">
          <Giva />
          <Search />
          <Carts/>
          <Navbar/>
          <Carousel/>
          <Images/>
          <Images2/>
          <Cards/>
          <Images3/>
        </div>
      </div>
    </>
  );
};

export default Header;
