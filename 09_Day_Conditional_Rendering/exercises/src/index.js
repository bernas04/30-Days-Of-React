import React from "react";
import ReactDOM from "react-dom/client";

import { Season } from "./Season.js";
import { TimeOfDay } from "./TimeOfDay.js";
import { Loader } from "./Loader.js";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <div>
    <Loader />
    <Season type="Winter" />
    <TimeOfDay date={`${new Date().getHours()}:${new Date().getMinutes()}`} />
  </div>
);
