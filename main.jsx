import React from "react";
import ReactDOM from "react-dom/client";
import Student from "./Student.jsx";
import Registration from "./Registration.jsx";

function Parent() {
  return (
    <div>
      <h1>Student Information</h1>

      <Student
        name="Oviya"
        age={20}
        city="Coimbatore"
      />

      <Student
        name="Priya"
        age={21}
        city="Chennai"
      />

      <Student
        name="Kavin"
        age={22}
        city="Madurai"
      />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Registration />
  </React.StrictMode>
);