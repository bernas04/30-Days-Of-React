import { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      x: 0,
      y: 0,
    };

    this.handleMouseOver = this.handleMouseOver.bind(this);
  }

  handleMouseOver() {
    console.log("Vou mexer");

    // Get screen width & height
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    // Generate random positions within screen boundaries
    const randomX = Math.floor(Math.random() * (screenWidth - 200)); // leave margin
    const randomY = Math.floor(Math.random() * (screenHeight - 100));

    // Update state
    this.setState({ x: randomX, y: randomY });
  }

  render() {
    const { x, y } = this.state;

    return (
      <div
        style={{
          height: "100vh",
          width: "100vw",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#222",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h1
          style={{
            fontFamily: "Montserrat",
            width: "fit-content",
            backgroundColor: "#63515B",
            color: "#FFF",
            padding: 10,
            borderRadius: 15,
            position: "absolute",
            left: x,
            top: y,
            transition: "all 0.3s ease",
            cursor: "pointer",
          }}
          onMouseOver={this.handleMouseOver}
        >
          30 days of React
        </h1>
      </div>
    );
  }
}

export default App;
