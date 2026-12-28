import React from "react";

function Registration() {
  return (
    <div>
      <h1>Registration Form</h1>

      <form onSubmit={(e) => {
        e.preventDefault();
        alert("Registration Successful!");
      }}>
        <label>Full Name:</label>
        <input type="text" placeholder="Enter Full Name" required />
        <br /><br />

        <label>Email Address:</label>
        <input type="email" placeholder="Enter Email" required />
        <br /><br />

        <label>Phone Number:</label>
        <input type="tel" placeholder="Enter Phone Number" required />
        <br /><br />

        <label>Password:</label>
        <input type="password" placeholder="Enter Password" required />
        <br /><br />

        <label>Confirm Password:</label>
        <input type="password" placeholder="Confirm Password" required />
        <br /><br />

        <label>Gender:</label>
        <input type="radio" name="gender" value="Male" required /> Male
        <input type="radio" name="gender" value="Female" /> Female
        <input type="radio" name="gender" value="Other" /> Other
        <br /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Registration;