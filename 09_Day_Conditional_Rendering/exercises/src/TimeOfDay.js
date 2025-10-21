import React from "react";
import ReactDOM from "react-dom";

export class TimeOfDay extends React.Component {
  constructor(props) {
    super(props);
    this.time = this.props.date;
    this.hour = this.props.date.split(":")[0];
    this.minutes = this.props.date.split(":")[1];
  }

  renderScreen = () => {
    const headerStyles = {
      fontFamily: "Montserrat",
      textAlign: "center",
      width: "100%",
      height: "100vh",
      margin: "0px",
    };
    if (this.hour >= 6 && this.hour < 12) {
      this.timeOfDay = "Morning";
      headerStyles["backgroundColor"] = "#E8C183";
      headerStyles["color"] = "#060606";
    } else if (this.hour === 12) {
      this.timeOfDay = "Noon";
      headerStyles["backgroundColor"] = "#F78900";
      headerStyles["color"] = "#F3B800";
    } else if (this.hour > 12 && this.hour < 17) {
      this.timeOfDay = "Afternoon";
      headerStyles["backgroundColor"] = "#48C9AC";
      headerStyles["color"] = "#F6E1BD";
    } else if (this.hour >= 17 && this.hour < 21) {
      this.timeOfDay = "Evening";
      headerStyles["backgroundColor"] = "#CF373E";
      headerStyles["color"] = "#EC603A";
    } else {
      this.timeOfDay = "Night";
      headerStyles["backgroundColor"] = "#090251";
      headerStyles["color"] = "#061D8D";
    }
    return headerStyles;
  };

  render() {
    const styles = this.renderScreen();

    return <h1 style={styles}>{this.timeOfDay}</h1>;
  }
}
