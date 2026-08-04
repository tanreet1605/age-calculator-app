import validator from "validator";

import * as EmailValidator from 'email-validator';
 
EmailValidator.validate("test@email.com"); // true

const handleSubmit = (e) => {
  e.preventDefault();

  if (!EmailValidator.validate();) {
    alert("Enter a valid email address");
    return;
  }

};