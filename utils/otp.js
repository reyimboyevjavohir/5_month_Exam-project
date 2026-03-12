function generateOTP() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function getOTPExpireTime(minutes = 5) {
  return new Date(Date.now() + minutes * 60 * 1000);
}

module.exports = {
  generateOTP,
  getOTPExpireTime
};