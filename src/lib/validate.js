export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

// Each validator returns an object of error messages. {} means the form is valid.
export function validateDonor({ name, bloodGroup, phone, city, age }) {
  const errors = {};
  if (name.trim().length < 3) errors.name = "Name must be at least 3 characters.";
  if (!bloodGroup) errors.bloodGroup = "Choose a blood group.";
  if (!/^01\d{9}$/.test(phone)) errors.phone = "Enter an 11-digit number starting with 01.";
  if (!city.trim()) errors.city = "City is required.";
  if (!(age >= 18 && age <= 60)) errors.age = "Age must be between 18 and 60.";
  return errors;
}

export function validateAuth({ email, password }) {
  const errors = {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";
  if (password.length < 6) errors.password = "Password must be at least 6 characters.";
  return errors;
}
