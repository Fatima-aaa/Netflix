import React from "react";
import "../assets/stylesheet/signup.css";
import logo from "../assets/logo.png";
import lang from "../assets/lang.png";

function Signup() {
  return (
    <>
    <div className="signup-wrapper">
      <div className="container-fluid px-0 signuppage">
        <div className="row signupheader gx-0 px-0 mx-0">
          <div className="col d-flex align-items-center">
            <img src={logo} alt="Logo" className="logo" />
          </div>
        </div>
        <div className="row signupform gx-0 px-0 mx-0 justify-content-center">
          <div className="col-9 col-md-4 d-flex justify-content-center">
            <div className="form-container">
              <div className="form-container-inner">
                <div className="form-container-inner-upper">
                  <h2 className="form-title">Sign In</h2>
                  <form className="form-content">
                    <input
                      type="text"
                      className="custom-input"
                      placeholder="Email or phone number"
                    />
                    <input
                      type="password"
                      className="custom-input"
                      placeholder="Password"
                    />
                    <button type="submit" className="custom-button-red">
                      Sign In
                    </button>
                    <div className="text-center">OR</div>
                    <button type="button" className="custom-button-grey">
                      Use a sign-In code
                    </button>
                    <a href="#" className="forgot-link">
                      Forgot password?
                    </a>
                  </form>
                </div>
                <div className="form-container-inner-lower">
                  <div className="checkbox-container">
                    <input type="checkbox" className="custom-checkbox" />
                    <label className="custom-checkbox-label">Remember Me</label>
                  </div>
                  <div className="form-text">
                    <p className=" textone">New to Netflix?</p>
                    <a href="#" className="signup-link">
                      Sign up now.
                    </a>
                  </div>
                  <p className="recaptcha">
                    This page is protected by Google reCAPTCHA to ensure you're
                    not a bot.
                    <a href="#" className="recaptcha-link">
                      Learn more.
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="signupfooter row gx-0 px-0 mx-0 align-items-center justify-content-center">
          <div className="col-9 footer-links-wrapper d-flex flex-wrap">
            <div className="footer-column">
              <p>
                Questions? Call <a href="">1-844-505-2993</a>{" "}
              </p>
              <a href="">FAQ</a>
              <a href="">Privacy</a>
              <a href="">Ad Choices</a>
              
              <select className="language-select">
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
              </select>
            </div>
            <div className="footer-column">
              <a href="">
                {" "}
                <br></br> <br></br>{" "}
              </a>
              <a href="">Help Center</a>
              <a href="">Cookie Preferences</a>
            </div>
            <div className="footer-column">
              <a href="">
                {" "}
                <br></br> <br></br>{" "}
              </a>
              <a href="">Netflix Shop</a>
              <a href="">Corporate Information</a>
            </div>
            <div className="footer-column">
              <a href="">
                {" "}
                <br></br> <br></br>{" "}
              </a>
              <a href="">Terms of Use</a>
              <a href="">
                Do Not Sell or Share My Personal
                <br />
                Information
              </a>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

export default Signup;
