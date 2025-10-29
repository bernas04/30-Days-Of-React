import React, { Component } from "react";
import ReactDOM from "react-dom";

const Input = ({ style, text, type }) => {
  return <input style={style} type={type} name={text} placeholder={type} />;
};

const inputWithStyles = (OrderComp) => {
  const inputStyles = {
    padding: "2px",
    borderRadius: "5px",
    marginRight: "10px",
  };

  return (props) => {
    return <OrderComp {...props} style={inputStyles} />;
  };
};

const InputText = inputWithStyles(Input);
const InputNumber = inputWithStyles(Input);
const InputButton = inputWithStyles(Input);
const InputCheckBox = inputWithStyles(Input);
const InputColor = inputWithStyles(Input);
const InputDate = inputWithStyles(Input);
const InputDateTimeLocal = inputWithStyles(Input);
const InputEmail = inputWithStyles(Input);
const InputFile = inputWithStyles(Input);
const InputHidden = inputWithStyles(Input);
const InputImage = inputWithStyles(Input);
const InputMonth = inputWithStyles(Input);
const InputPassword = inputWithStyles(Input);
const InputRadio = inputWithStyles(Input);
const InputRange = inputWithStyles(Input);
const InputReset = inputWithStyles(Input);
const InputSearch = inputWithStyles(Input);
const InputSubmit = inputWithStyles(Input);
const InputTel = inputWithStyles(Input);
const InputTime = inputWithStyles(Input);
const InputUrl = inputWithStyles(Input);
const InputWeek = inputWithStyles(Input);

class App extends Component {
  render() {
    return (
      <div className="App">
        <h1>Higher order components</h1>
        <InputText text="Input Text" type="text" />
        <InputNumber text="Input Number" type="number" />
        <InputButton text="Input Button" type="button" />
        <InputCheckBox text="Input Check Box" type="checkBox" />
        <InputColor text="Input Color" type="color" />
        <InputDate text="Input Date" type="date" />
        <InputDateTimeLocal text="Input DateTime-Local" type="datetime-local" />
        <InputEmail text="Input Email" type="email" />
        <InputFile text="Input File" type="file" />
        <InputHidden text="Input Hidden" type="hidden" />
        <InputImage text="Input Image" type="image" />
        <InputMonth text="Input Month" type="month" />
        <InputPassword text="Input Password" type="password" />
        <InputRadio text="Input Radio" type="radio" />
        <InputRange text="Input Range" type="range" />
        <InputReset text="Input Reset" type="reset" />
        <InputSearch text="Input Search" type="search" />
        <InputSubmit text="Input Submit" type="submit" />
        <InputTel text="Input Tel" type="tel" />
        <InputTime text="Input Time" type="time" />
        <InputUrl text="Input URL" type="url" />
        <InputWeek text="Input Week" type="week" />
      </div>
    );
  }
}

export default App;
