import React from "react";
import ReactDOM from "react-dom/client";
import cssImage from "./img/css_logo.png";
import jsImage from "./img/js_logo.png";
import htmlImage from "./img/html_logo.png";
import reactImage from "./img/react_logo.png";

const root = ReactDOM.createRoot(document.getElementById("root"));

const headerStyles = {
  textAlign: "center",
  backgroundColor: "#FFF",
  borderRadius: 15,
  padding: 20,
  fontFamily: "Montserrat",
  margin: "0px 30px 20px",
};

const footerStyles = {
  textAlign: "center",
  backgroundColor: "#C2E6F4",
  borderRadius: 15,
  padding: 20,
  fontFamily: "Montserrat",
  margin: "0px 30px",
};

const imageStyle = {
  display: "inline-block",
  marginTop: 50,
};

const Header = (props) => (
  <div style={headerStyles}>
    <h1>{props.title}</h1>
    <div style={imageStyle}>
      <img
        style={{ width: "300px", height: "300px", margin: "0 5px" }}
        src={props.cssImage}
        alt="CSS"
      />
      <img
        style={{ width: "300px", height: "300px", margin: "0 5px" }}
        src={props.jsImage}
        alt="JS"
      />
      <img
        style={{ width: "300px", height: "300px", margin: "0 5px" }}
        src={props.htmlImage}
        alt="HTML"
      />
      <img
        style={{ width: "300px", height: "300px", margin: "0 5px" }}
        src={props.reactImage}
        alt="REACT"
      />
    </div>
  </div>
);

const Input = (props) => {
  const inputStyle = {
    backgroundColor: "#FFF",
    border: "None",
    padding: 15,
    borderRadius: 15,
  };

  if (props.isLastOne === undefined) {
    inputStyle["marginRight"] = 15;
  }

  return (
    <input
      style={inputStyle}
      type={props.type}
      placeholder={props.placeholder}
    ></input>
  );
};

const Button = (props) => (
  <button
    style={{
      cursor: "pointer",
      backgroundColor: "#F37474",
      width: 275,
      marginTop: 30,
      border: "None",
      padding: 15,
      borderRadius: 15,
      color: "#FFF",
      fontSize: 15,
    }}
    type="submit"
  >
    {props.text}
  </button>
);

const Footer = (props) => (
  <div style={footerStyles}>
    <div>
      <h1>{props.title}</h1>
      <p>{props.description}</p>
      <Input type="text" placeholder="First Name" />
      <Input type="text" placeholder="Last Name" />
      <Input type="email" placeholder="Email" isLastOne="true" />
    </div>
    <Button text="Submit" />
  </div>
);

const App = () => (
  <>
    <Header
      title="Frontend technologies"
      cssImage={cssImage}
      jsImage={jsImage}
      htmlImage={htmlImage}
      reactImage={reactImage}
    />
    <Footer
      title="Subscribe"
      description="Sign up with your email address to receive news and updates."
    />
  </>
);

root.render(<App />);
