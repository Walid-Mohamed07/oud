export const LOWER_CASE_REGEX = /[a-z]/;
export const UPPER_CASE_REGEX = /[A-Z]/;
export const NUMBER_REGEX = /[0-9]/;
export const SPECIAL_CHAR_REGEX = /[!@#$%^&*(),.?":{}|<>]/;
export const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;
export const EMAIL_REGEX = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i;
export const NAME_REGEX = /^[a-zA-Z\s]*$/;
export const PHONE_REGEX = /^\+?[1-9]\d{1,14}$/;
