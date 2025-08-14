const RingDropdown = () => {
  return (
    <>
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
    </>
  );
};

export default RingDropdown;
