import React from "react";
import ReactDOM from "react-dom";

export class Season extends React.Component {
  constructor(props) {
    super(props);
    this.season = props.type;
  }

  render() {
    const headerStyles = {
      fontFamily: "Montserrat",
      textAlign: "center",
      width: "100%",
      height: "100vh",
      margin: "0px",
    };

    let message = "";
    switch (this.season.toLowerCase()) {
      case "autumn":
        headerStyles["backgroundColor"] = "#0F4C5C";
        headerStyles["color"] = "#FB8B24";
        message = `Hello ${this.season}!`;
        break;
      case "winter":
        headerStyles["backgroundColor"] = "#74A5C3";
        headerStyles["color"] = "#A4F4FF";
        message = `Hello ${this.season}!`;
        break;
      case "spring":
        headerStyles["backgroundColor"] = "#5E8D5A";
        headerStyles["color"] = "#F6B9AD";
        message = `Hello ${this.season}!`;
        break;
      case "summer":
        headerStyles["backgroundColor"] = "#00BFAF";
        headerStyles["color"] = "#FD8A5E";
        message = `Hello ${this.season}!`;
        break;
      default:
        message = "Invalid season selected";
        break;
    }
    return (
      <div style={headerStyles}>
        <h1 style={{ margin: "0px", fontSize: "40px" }}>{message}</h1>
      </div>
    );
  }
}
