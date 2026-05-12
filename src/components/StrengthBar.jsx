import React from "react";
import "/Users/goat/SM25/JSX/Mini Project/src/components/StrenghtBar.css";

export default function StrengthBar({ password }) {

  let score = 0;

  let hasUppercase = false;
  let hasNumber = false;
  let hasSpecial = false;
  let color = "";
  let label = "";

  const specialChars = "!@#$%^&*";

  for (let i = 0; i < password.length; i++) {
    const char = password[i];

    if (char >= "A" && char <= "Z") {
      hasUppercase = true;
    }

    if (char >= "0" && char <= "9") {
      hasNumber = true;
    }

    if (specialChars.includes(char)) {
      hasSpecial = true;
    }
  }

  if (password.length >= 8) score++;
  if (hasUppercase) score++;
  if (hasNumber) score++;
  if (hasSpecial) score++;

  if (score <= 1) {
    color = "red";
    label = "Weak";
  } 
  else if (score <= 3) {
    color = "orange";
    label = "Medium";
  } else {
    color = "green";
    label = "Strong";
  }

  return (
    <div className="bar-wrapper">

      <div className="bar-container">
        <div
          className="bar"
          style={{
            width: ((score / 4) * 100) + "%",
            backgroundColor: color,
          }}
        ></div>
      </div>

      <p>{label}</p>

    </div>
  );
}