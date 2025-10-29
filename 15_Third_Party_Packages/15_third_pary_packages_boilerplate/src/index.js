import React, { Component } from "react";
import axios from "axios";
import ReactDOM from "react-dom";
import moment from "moment";
import styled from "styled-components";
import {
  TiSocialLinkedinCircular,
  TiSocialGithubCircular,
  TiSocialTwitterCircular,
} from "react-icons/ti";

const Title = styled.h1`
  font-size: 70px;
  font-weight: 300;
`;
const SubTitle = styled.h2`
  font-weight: 300;
`;

const Header = styled.header`
  background-color: #61dbfb;
  padding: 25;
  padding: 10px;
  margin: 0;
`;

class App extends Component {
  constructor(props) {
    super(props);
    console.log("I am  the constructor and  I will be the first to run.");
    this.state = {
      firstName: "John",
      data: [],
      day: 1,
      congratulate: "",
    };
  }

  componentDidMount() {
    const API_URL =
      "https://restcountries.com/v3.1/all?fields=name,capital,population,languages";
    axios
      .get(API_URL)
      .then((response) => {
        console.log(response);
        this.setState({ data: response.data });
      })
      .catch((error) => {
        console.log(error);
      });
  }
  static getDerivedStateFromProps(props, state) {
    return { firstName: props.firstName };
  }
  shouldComponentUpdate(nextProps, nextState) {
    console.log(nextProps, nextState);
    console.log(nextState.day);
    if (nextState.day > 31) {
      return false;
    } else {
      return true;
    }
  }

  doChallenge = () => {
    this.setState({
      day: this.state.day + 1,
    });
  };
  renderCountries = () => {
    return this.state.data.map((country) => {
      const name = country.name?.common || "—";
      const capitals = Array.isArray(country.capital)
        ? country.capital.join(", ")
        : "—";
      const languagesArr = country.languages
        ? Object.values(country.languages)
        : [];
      const languageLabel = languagesArr.length > 1 ? "Languages" : "Language";
      const flagSrc = country.flags?.png || country.flags?.svg;
      const flagAlt = country.flags?.alt || `${name} flag`;

      return (
        <div key={country.cca3 || name} className="country-card">
          {flagSrc && <img src={flagSrc} alt={flagAlt} width={120} />}
          <h1>{name}</h1>
          <p>Capital: {capitals}</p>
          <p>
            {languageLabel}:{" "}
            {languagesArr.length ? languagesArr.join(", ") : "—"}
          </p>
          <p>Population: {country.population?.toLocaleString?.() ?? "—"}</p>
        </div>
      );
    });
  };
  componentDidUpdate(prevProps, prevState) {
    if (prevState.day == 30) {
      this.setState({
        congratulate: "Congratulations,Challenge has been completed",
      });
    }
    console.log(prevState, prevProps);
  }

  render() {
    return (
      <div className="App">
        <Header>
          <Title>30 Days Of React</Title>
          <h2>Getting Started React</h2>
          <h3>JavaScript Library</h3>
          <p>Instructor: Asabeneh Yetayey</p>
          <small>Oct 15, 2020</small>
        </Header>
        <p>This challenge was started {moment("2020-10-01").fromNow()}</p>
        <p>The challenge will be over in {moment("2020-10-30").fromNow()}</p>
        <p>Today is {moment(new Date()).format("MMMM DD, YYYY HH:mm")}</p>
        <h1>React Component Life Cycle</h1>
        <h1>Calling API</h1>
        <TiSocialLinkedinCircular />
        <TiSocialGithubCircular />
        <TiSocialTwitterCircular />

        <button onClick={this.doChallenge}>Do Challenge</button>
        <p>Challenge: Day {this.state.day}</p>
        {this.state.congratulate && <h2>{this.state.congratulate}</h2>}
        <div>
          <p>There are {this.state.data.length} countries in the api</p>
          <div className="countries-wrapper">{this.renderCountries()}</div>
        </div>
      </div>
    );
  }
}

const rootElement = document.getElementById("root");
ReactDOM.render(<App />, rootElement);
