import React from "react";
import ReactDOM from "react-dom";

export class Loader extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: true,
      data: "",
    };

    setTimeout(() => {
      this.setState({
        data: {
          id: 1,
          name: "Bernardo",
          address: "Braga",
        },
        loading: false,
      });
    }, 2000);
  }

  render() {
    const headerStyle = { textAlign: "center", fontFamily: "Montserrat" };
    const {
      loading,
      data: { id, name, address },
    } = this.state;

    return loading ? (
      <div style={headerStyle}>
        <h1>Data not loaded</h1>
      </div>
    ) : (
      <div style={headerStyle}>
        <h1 key={id}>
          {name} lives in {address}
        </h1>
      </div>
    );
  }
}
