const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^(\+234|0)[789][01]\d{8}$/;

export function validateEmail(email, alertEl) {
  if (!emailRegex.test(email.trim().toLowerCase())) {
    alertEl.innerHTML = "Enter a valid email address.";
    return false;
  }
  return true;
}

export function validatePassword(password, alertEl) {
  if (password.length < 8) {
    alertEl.innerHTML = "Password must be at least 8 characters.";
    return false;
  }
  return true;
}

export function validateSignup({ email, password, confirmPassword, fullname, phonenumber }, alertEl) {
  if (!fullname.trim()) {
    alertEl.innerHTML = "Full name is required.";
    alertScreen.style.color = "white";
    return false;
  }
  if (!validateEmail(email, alertEl)){
    alertEl.innerHTML = "Enter a valid email.";
    alertScreen.style.color = "white";
    return false;
  } 
  if (!phoneRegex.test(phonenumber.trim())) {
    alertEl.innerHTML = "Enter a valid Nigerian phone number (e.g., 08012345678 or +2348012345678).";
    return false;
  }
  if (!validatePassword(password, alertEl)) return false;
  if (password !== confirmPassword) {
    alertEl.innerHTML = "Passwords do not match.";
    alertScreen.style.color = "white";
    return false;
  }
  return true;
}

export function validateLogin({ email, password }, alertEl) {
  if (!validateEmail(email, alertEl)) return false;
  if (!password.trim()) {
    alertEl.innerHTML = "Password is required.";
    alertScreen.style.color = "white";
    return false;
  }
  return true;
}
