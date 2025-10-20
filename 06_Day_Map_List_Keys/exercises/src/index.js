import React from "react";
import ReactDOM from "react-dom/client";
import { tenHighestPopulation } from "./data/ten_most_highest_populations.js";

let allNumbers = [];
for (let i = 0; i <= 31; i++) {
  allNumbers.push(i);
}

const NumbersGrid = (props) => {
  /* Helpers */
  const isPrime = (num) => {
    for (let i = 2, s = Math.sqrt(num); i <= s; i++) {
      if (num % i === 0) return false;
    }
    return num > 1;
  };

  const colorChooser = (number) =>
    isPrime(number) ? "#FDDB3A" : number % 2 === 0 ? "#21BF73" : "#FD5E53";

  /* */

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(8, 1fr)",
        gap: 5,
      }}
    >
      {props.numbers.map((number) => (
        <div
          key={number}
          style={{
            backgroundColor: colorChooser(number),
            aspectRatio: "1 / 1", // ← perfect square
            display: "grid",
            placeItems: "center", // ← center number both axes
            fontSize: 36,
            color: "#fff",
            borderRadius: 8,
            fontWeight: 700,
          }}
        >
          {number}
        </div>
      ))}
    </div>
  );
};

const HexadecimalColors = () => {
  const NUMBER_OF_COLORS = 32;
  const returnColor = () => {
    let str = "0123456789abcdef";
    let color = "";
    for (let i = 0; i < 6; i++) {
      let index = Math.floor(Math.random() * str.length);
      color += str[index];
    }
    return "#" + color;
  };

  const colors = Array.from({ length: NUMBER_OF_COLORS }, () => returnColor());

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(8, 1fr)",
        gap: 5,
      }}
    >
      {colors.map((color, index) => (
        <div
          key={index}
          style={{
            backgroundColor: color,
            aspectRatio: "1 / 1", // ← perfect square
            display: "grid",
            placeItems: "center", // ← center number both axes
            fontSize: 36,
            color: "#fff",
            borderRadius: 8,
            fontWeight: 700,
          }}
        >
          {color}
        </div>
      ))}
    </div>
  );
};

const MostPopulatedCountries = (props) => {
  const rowStyles = {
    display: "grid",
    gridTemplateColumns: "180px 1fr 160px",
    alignItems: "center",
    gap: "14px",
    padding: "8px 0",
  };

  const trackStyles = {
    height: 26,
    background: "rgba(0,0,0,0.08)",
    borderRadius: 6,
    overflow: "hidden",
  };
  const maxPop = Math.max(...props.data.map((d) => d.population));

  const returnBar = (number) => {
    const pct = (number / maxPop) * 100;
    return (
      <div style={trackStyles} aria-hidden>
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            background: "#FFA500", // orange
            borderRadius: 6,
            transition: "width 300ms ease",
          }}
        />
      </div>
    );
  };

  return (
    <div
      style={{ fontFamily: "Montserrat, system-ui, sans-serif", margin: 24 }}
    >
      {props.data.map(({ country, population }) => (
        <div key={country} style={rowStyles}>
          <div style={{ fontWeight: 700 }}>{country.toUpperCase()}</div>
          {returnBar(population)}
          <div style={{ textAlign: "right", fontWeight: 700 }}>
            {population.toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
};

const App = () => (
  <div
    style={{
      backgroundColor: "#F5F5F5",
      textAlign: "center",
      fontFamily: "Montserrat",
      padding: 20,
      margin: 30,
      borderRadius: 15,
    }}
  >
    <h1 style={{ fontSize: 40 }}>30 days of React</h1>
    <p style={{ fontSize: 20 }}>Number Generator</p>
    <NumbersGrid numbers={allNumbers} />
    <p style={{ fontSize: 20 }}>Hexadecimal Colors</p>
    <HexadecimalColors />
    <h2 style={{ fontSize: 30 }}>World Population</h2>
    <p style={{ fontSize: 20 }}>Ten most populated countries</p>
    <MostPopulatedCountries data={tenHighestPopulation} />
  </div>
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
