function generateSecureOTP(length = 6) {
  const digits = '0123456789';
  const randomValues = new Uint32Array(length);
  crypto.getRandomValues(randomValues);

  let otp = '';
  for (let i = 0; i < length; i++) {
    otp += digits[randomValues[i] % 10];
  }
  return otp;
}

export default generateSecureOTP;
