export const isGoogleEmail = (email: string) => {
  return email.toLowerCase().endsWith("@gmail.com");
};

export const isMicrosoftEmail = (email: string) => {
  return /@(outlook|hotmail|live|unisanta\.br|santacecilia\.com\.br)$/i.test(email);
};