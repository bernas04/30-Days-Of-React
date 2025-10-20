import React from "react";
import ReactDOM from "react-dom/client";
import myImage from "./img/asabeneh.jpg";
import HexaColor from "./Hexa.js";

/* STYLING */
const InputComponent = ({ style, type, id, placeholder }) => (
  <input style={style} type={type} id={id} placeholder={placeholder}></input>
);

const ButtonComponent = ({ text }) => (
  <button
    style={{
      margin: "30px 0",
      backgroundColor: "#F37474",
      color: "white",
      border: "None",
      padding: 15,
      borderRadius: 10,
      cursor: "pointer",
      width: 350,
    }}
    type="Submit"
  >
    {text}
  </button>
);

const ContainerComponent = ({ title, paragraph }) => (
  <div
    style={{
      textAlign: "center",
      backgroundColor: "#C2E6F4",
      padding: "50px",
      borderRadius: "15px",
      margin: "50px",
    }}
  >
    <h1 style={{ fontFamily: "Helvetica Neue" }}>{title}</h1>
    <p style={{ fontFamily: "Montserrat", fontSize: 20 }}>{paragraph}</p>
    <div style={{ marginTop: "50px" }}>
      <InputComponent
        style={{
          marginRight: 10,
          borderRadius: 10,
          padding: 15,
          border: "None",
          fontFamily: "Montserrat",
        }}
        type="text"
        id="firstName"
        placeholder="First Name"
      />
      <InputComponent
        style={{
          marginRight: 10,
          borderRadius: 10,
          padding: 15,
          border: "None",
          fontFamily: "Montserrat",
        }}
        type="text"
        id="lastName"
        placeholder="Last Name"
      />
      <InputComponent
        style={{
          borderRadius: 10,
          padding: 15,
          border: "None",
          fontFamily: "Montserrat",
        }}
        type="email"
        id="inputEmail"
        placeholder="Email"
      />
    </div>
    <ButtonComponent text="Subscribe" />
  </div>
);

/* HexaColor Generator */

const ColorStack = () => {
  return (
    <>
      <HexaColor />
      <HexaColor />
      <HexaColor />
      <HexaColor />
      <HexaColor />
      <HexaColor />
    </>
  );
};

/* Profile */
const userSkills = [
  "HTML",
  "CSS",
  "Sass",
  "JS",
  "React",
  "Redux",
  "Node",
  "MongoDB",
  "Python",
  "Flask",
  "Django",
  "NumPy",
  "Pandas",
  "Data Analysis",
  "MySQL",
  "GraphQL",
  "D3.js",
  "Gatsby",
  "Docker",
  "Heroku",
  "Git",
];

const Skills = ({ skillsArray }) =>
  skillsArray.map((skill) => (
    <div
      key={skill}
      style={{
        backgroundColor: "#2ACFCF",
        display: "inline-block",
        fontSize: 20,
        padding: 20,
        marginRight: 10,
        marginTop: 10,
        borderRadius: 15,
        color: "#FFF",
      }}
    >
      {skill}
    </div>
  ));

const ProfileContainer = ({ profileImage, name, location, skillsArray }) => (
  <div
    style={{
      backgroundColor: "#FFF",
      margin: 50,
      padding: 50,
      lineHeight: 1.5,
      borderRadius: 15,
    }}
  >
    <img style={{ borderRadius: "50%" }} src={profileImage} alt="Profile" />
    <h2 style={{ fontFamily: "Montserrat", fontSize: 20 }}>
      <strong>{name}</strong>
    </h2>
    <p
      style={{
        fontSize: 20,
        fontFamily: "Robot",
        marginTop: 60,
        marginBottom: 60,
      }}
    >
      {location}
    </p>
    <h1>Skills</h1>
    <Skills skillsArray={skillsArray} />
    <p>
      Joined on {new Date().getFullYear()}/{new Date().getMonth() + 1}/
      {new Date().getDate()}
    </p>
  </div>
);

const App = () => (
  <div>
    <ProfileContainer
      profileImage={myImage}
      name={"Bernardo Farias"}
      location={"Senior Frontend Developer, Portugal"}
      skillsArray={userSkills}
    />
    {<ColorStack />}
    <ContainerComponent
      title="Subscribe"
      paragraph="Sign up with your email address to receive news updated"
    />
  </div>
);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App />);
