import RingDropdown from "./RingDropdown";
import "../App.css"

const ShopbyCatagory = () => {
  return (
    <>
      <div className="dropdown1 ">
        <li class="nav-item dropdown clrr">
          <a
            class="nav-link dropdown-toggle "
            href="#"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            Shop by Catagory
          </a>
          <ul class="dropdown-menu">
            <li>
              <a class="dropdown-item" href="#">
                All
              </a>
            </li>

            <li>
              <a
                class="dropdown-item dropdown-toggle dropdown-toggle-split "
                href="#"
              >
                Ring
              </a>
              <div className="dropdown2">
                <div
                  data-bs-spy="scroll"
                  data-bs-target="#list-example"
                  data-bs-smooth-scroll="true"
                  class="scrollspy-example"
                  tabindex="0"
                  style={{height:"200px", width:"250px",overflow:"auto"}}
                >
                  <h6 id="list-item-1">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        All Rings
                      </a>
                    </li>
                  </h6>

                  <h6 id="list-item-2">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        Shop By Price
                      </a>
                    </li>
                  </h6>

                  <h6 id="list-item-3">
                    <li>
                      <a class="dropdown-item" href="#">
                        UNder 1500
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        1500 to 3000
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        3000 to 5000
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Above 5000
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        Shop by Metal
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        925 Silver
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Pure Gold
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        Shop By Colour
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Silver
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Gold Plated
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Rose Gold
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Oxidised
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        Shop By Style
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Everyday
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Office
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Party
                      </a>
                    </li>
                  </h6>
                </div>
              </div>
            </li>

            <li>
              <a
                class="dropdown-item dropdown-toggle dropdown-toggle-split "
                href="#"
              >
                Necklaces & Pendants
              </a>
              <div className="dropdown2">
                <div
                  data-bs-spy="scroll"
                  data-bs-target="#list-example"
                  data-bs-smooth-scroll="true"
                  class="scrollspy-example"
                  tabindex="0"
                  style={{ height: "200px", width: "250px", overflow: "auto" }}
                >
                  <h6 id="list-item-1">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        All Necklaces & Pendants
                      </a>
                    </li>
                  </h6>

                  <h6 id="list-item-2">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        Shop By Price
                      </a>
                    </li>
                  </h6>

                  <h6 id="list-item-3">
                    <li>
                      <a class="dropdown-item" href="#">
                        UNder 1500
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        1500 to 3000
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        3000 to 5000
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Above 5000
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        Shop by Metal
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        925 Silver
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Pure Gold
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        Shop By Colour
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Silver
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Rose Plated
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Gold Plated
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Oxidised Silver
                      </a>
                    </li>
                  </h6>

                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        Shop By Style
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Office
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Party
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Everyday
                      </a>
                    </li>
                  </h6>
                </div>
              </div>
            </li>
            <li>
              <a
                class="dropdown-item dropdown-toggle dropdown-toggle-split "
                href="#"
              >
                Bracelets
              </a>
              <div className="dropdown2">
                <div
                  data-bs-spy="scroll"
                  data-bs-target="#list-example"
                  data-bs-smooth-scroll="true"
                  class="scrollspy-example"
                  tabindex="0"
                  style={{ height: "200px", width: "250px", overflow: "auto" }}
                >
                  <h6 id="list-item-1">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        All Bracelets
                      </a>
                    </li>
                  </h6>

                  <h6 id="list-item-2">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        Shop By Price
                      </a>
                    </li>
                  </h6>

                  <h6 id="list-item-3">
                    <li>
                      <a class="dropdown-item" href="#">
                        Under 1500
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        1500 to 3000
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        3000 to 5000
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Above 5000
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        Shop by Metal
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        925 Silver
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Pure Gold
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        Shop By Colour
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Silver
                      </a>
                    </li>
                  </h6>

                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Rose Gold
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Gold Plated
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Oxidised Silver
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        Shop By Style
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Everyday
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Office
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Party
                      </a>
                    </li>
                  </h6>
                </div>
              </div>
            </li>
            <li>
              <a
                class="dropdown-item dropdown-toggle dropdown-toggle-split "
                href="#"
              >
                Earrings
              </a>
              <div className="dropdown2">
                <div
                  data-bs-spy="scroll"
                  data-bs-target="#list-example"
                  data-bs-smooth-scroll="true"
                  class="scrollspy-example"
                  tabindex="0"
                  style={{ height: "200px", width: "250px", overflow: "auto" }}
                >
                  <h6 id="list-item-1">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        All Earrings
                      </a>
                    </li>
                  </h6>

                  <h6 id="list-item-2">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        Shop By Price
                      </a>
                    </li>
                  </h6>

                  <h6 id="list-item-3">
                    <li>
                      <a class="dropdown-item" href="#">
                        UNder 1500
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        1500 to 3000
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        3000 to 5000
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Above 5000
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        Shop by Metal
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        925 Silver
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Pure Gold
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        Shop By Colour
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Silver
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Rose Gold
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Gold Plated
                      </a>
                    </li>
                  </h6>

                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Oxidised Silver
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        Shop By Style
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Everyday
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Office
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Party
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Wedding
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Piercing
                      </a>
                    </li>
                  </h6>
                </div>
              </div>
            </li>
            <li>
              <a class="dropdown-item" href="#">
                Anklets
              </a>
            </li>

            <li>
              <a
                class="dropdown-item dropdown-toggle dropdown-toggle-split "
                href="#"
              >
                Other Categories
              </a>
              <div className="dropdown2">
                <div
                  data-bs-spy="scroll"
                  data-bs-target="#list-example"
                  data-bs-smooth-scroll="true"
                  class="scrollspy-example"
                  tabindex="0"
                  style={{ height: "200px", width: "250px", overflow: "auto" }}
                >
                  <h6 id="list-item-1">
                    <li>
                      <a class="dropdown-item fw-bold" href="#">
                        All
                      </a>
                    </li>
                  </h6>

                  <h6 id="list-item-3">
                    <li>
                      <a class="dropdown-item" href="#">
                        Jewellery Sets
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Personlised
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Watch Charms
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Mangalsutras
                      </a>
                    </li>
                  </h6>

                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Chains
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Toes Rings
                      </a>
                    </li>
                  </h6>

                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Nose Pins
                      </a>
                    </li>
                  </h6>
                  <h6 id="list-item-4">
                    <li>
                      <a class="dropdown-item" href="#">
                        Kids
                      </a>
                    </li>
                  </h6>
                </div>
              </div>
            </li>
          </ul>
        </li>
      </div>
    </>
  );
};

export default ShopbyCatagory;
