// index.js
import React from "react";
import ReactDOM from "react-dom";
import { countriesData } from "./data/countries.js";

// A button component
const Button = ({ text, onClick, style }) => (
  <button style={style} onClick={onClick}>
    {text}
  </button>
);

// CSS styles in JavaScript Object
const buttonStyles = {
  backgroundColor: "#61dbfb",
  padding: 10,
  border: "none",
  borderRadius: 5,
  margin: 3,
  cursor: "pointer",
  fontSize: 18,
  color: "white",
};

// class based component
class Header extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    const {
      welcome,
      title,
      subtitle,
      author: { firstName, lastName },
      date,
    } = this.props.data;

    return (
      <header style={this.props.styles}>
        <div className="header-wrapper">
          <h1>{welcome}</h1>
          <h2>{title}</h2>
          <h3>{subtitle}</h3>
          <p>
            {firstName} {lastName}
          </p>
          <small>{date}</small>
        </div>
      </header>
    );
  }
}

class Main extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    const { styles, onClick, countryInfo } = this.props;

    if (countryInfo === null) {
      return (
        <main style={styles}>
          <div style={{ textAlign: "center" }} className="main-wrapper">
            <div
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "10px",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                padding: "20px",
                margin: "20px auto",
                maxWidth: "350px",
                textAlign: "center",
              }}
            >
              <h2 style={{ fontSize: "50" }}>No country selected!</h2>
            </div>
            <Button
              text={"Select Country"}
              onClick={onClick}
              style={buttonStyles}
            />
          </div>
        </main>
      );
    } else {
      const { flagImage, name, capital, language, population, currency } =
        countryInfo;

      let languageFormatted;
      if (language.length > 1) {
        languageFormatted = language.join(", ");
      }
      return (
        <main style={styles}>
          <div style={{ textAlign: "center" }} className="main-wrapper">
            <div
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "10px",
                boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                padding: "20px",
                margin: "20px auto",
                maxWidth: "350px",
                textAlign: "center",
              }}
            >
              {/*  
                <img src={flagImage} alt="Country flag" />
              */}
              <h2 style={{ fontSize: "50" }}>{name}</h2>
              <div style={{ textAlign: "left", padding: 20 }}>
                <p>
                  <strong>Capital:</strong> {capital}
                </p>
                <p>
                  <strong>Language:</strong>{" "}
                  {language.length > 1 ? languageFormatted : language}
                </p>
                <p>
                  <strong>Population:</strong> {population.toString()}
                </p>
                <p>
                  <strong>Currency:</strong> {currency}
                </p>
              </div>
            </div>
            <Button
              text={"Select Country"}
              onClick={onClick}
              style={buttonStyles}
            />
          </div>
        </main>
      );
    }
  }
}

// Footer Component
// Class component
class Footer extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <footer>
        <div className="footer-wrapper">
          <p>Copyright {this.props.date.getFullYear()}</p>
        </div>
      </footer>
    );
  }
}

class App extends React.Component {
  state = {
    count: 0,
    styles: {
      backgroundColor: "",
      color: "",
    },
    country: null,
  };

  changeCountry = () => {
    const selectedCountry =
      countriesData[Math.floor(Math.random() * countriesData.length)];
    this.setState({
      country: {
        name: selectedCountry.name,
        flagImage: selectedCountry.flag,
        capital: selectedCountry.capital,
        language: selectedCountry.languages,
        population: selectedCountry.population,
        currency: selectedCountry.currency,
      },
    });
  };
  render() {
    const data = {
      welcome: "Welcome to 30 Days Of React",
      title: "Getting Started React",
      subtitle: "JavaScript Library",
      author: {
        firstName: "Asabeneh",
        lastName: "Yetayeh",
      },
      date: "Oct 7, 2020",
    };

    return (
      <div style={this.state.styles} className="app">
        {this.state.backgroundColor}
        <Header styles={this.state.styles} data={data} />
        <Main
          countryInfo={this.state.country}
          styles={this.state.styles}
          onClick={this.changeCountry}
        />
        <Footer date={new Date()} />
      </div>
    );
  }
}

const rootElement = document.getElementById("root");
ReactDOM.render(<App />, rootElement);
