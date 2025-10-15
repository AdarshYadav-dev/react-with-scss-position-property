import "./App.scss";
import containerLogo from "/container-logo.png";

function App() {
  return (
    <>
      <div className="main-container">
        <h1>Using Position Property !!</h1>
      </div>

      <div className="container center">
        <div className="containerimg">
          <img src={containerLogo} alt="container-logo" />
        </div>

        <div className="container-content">
          <p className="container-contact-us">Contact us</p>
          <p className="container-heading">
            We help you to grow your business faster & easier.
          </p>
          <p className="container-para">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididun.
          </p>
          <button className="container-btn">Contact Us</button>
        </div>
      </div>
    </>
  );
}

export default App;
