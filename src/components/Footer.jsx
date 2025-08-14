import "../App.css";
import FootNav from "./FootNav";
import FootNav2 from "./FootNav2";
const Footer = () => {
  return (
    <>
      <div className="foot-sec">
        <a href="#" class="btn  fw-normal">
          <p>Know More about GIVA</p>
        </a>
      </div>
      <FootNav/>
      <FootNav2/>
    </>
  );
};

export default Footer;
