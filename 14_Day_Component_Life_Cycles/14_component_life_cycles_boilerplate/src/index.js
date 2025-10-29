import React, { Component } from "react";
import ReactDOM from "react-dom";

class App extends Component {
  constructor(props) {
    super(props);
    console.log("I am  the constructor and  I will be the first to run.");
    this.state = {
      firstName: "John",
      day: 1,
      congratulate: "",
    };
  }

  shouldComponentUpdate(nextProps, nextState) {
    console.log(
      "shouldComponentUpdate " +
        JSON.stringify(nextProps) +
        " " +
        JSON.stringify(nextState)
    );
    if (nextState.day > 31) {
      return false;
    } else {
      return true;
    }
  }
  // the doChallenge increment the day by one
  doChallenge = () => {
    this.setState({
      day: this.state.day + 1,
    });
  };

  componentDidUpdate(prevProps, prevState) {
    if (prevState.day == 30) {
      this.setState({
        congratulate: "Congratulations,Challenge has been completed",
      });
    }
    console.log(
      "componentDidMount " +
        JSON.stringify(prevProps) +
        " " +
        JSON.stringify(prevState)
    );
  }

  render() {
    return (
      <div className="App">
        <h1>React Component Life Cycle</h1>
        <button onClick={this.doChallenge}>Do Challenge</button>
        <p>Challenge: Day {this.state.day}</p>
        {this.state.congratulate && <h2>{this.state.congratulate}</h2>}
      </div>
    );
  }
}

const rootElement = document.getElementById("root");
ReactDOM.render(<App />, rootElement);
