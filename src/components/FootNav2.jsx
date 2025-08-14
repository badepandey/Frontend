import PopularNav from "./PopularNav";

const FootNav2 = () => {

  
  return (
    <>
      <div className="footnav">
        <div className="footnav2">
          <button className="btnimg">
            <center>
              <h6>Download the GIVA App</h6>
              <p>(8M+ Downloads | 4.4⭐)</p>
              <img
                src={"public/Images/pic61.png"}
                style={{ height: "auto", width: "380px" }}
                class="imgg"
                alt="..."
              />
              <p>Get 5% cashback on every order!</p>
            </center>
          </button>
        </div>
        <center>
          <div className="">
            <h2 className="fw-normal">Channel Partners</h2>

            <div className="footnav4">
              <img
                src={"public/Images/pic62.png"}
                style={{ height: "auto", width: "400px" }}
                class=""
                alt="..."
              />
            </div>
          </div>
        </center>
      </div>

      <div className="logo__btn">
        <center>
          <img
            src={"public/Images/pic63.png"}
            style={{ height: "auto", width: "400px" }}
            class=""
            alt="..."
          />
        </center>
      </div>
      <button className="btn">
         <p>© 2025, GIVA Jewellery</p>
      </button>

      <PopularNav/>
    </>
  );
};

export default FootNav2;
