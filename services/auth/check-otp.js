const otplib = require('otplib');
console.log(Object.keys(otplib));
try {
    console.log('authenticator keys:', Object.keys(otplib.authenticator));
} catch (e) {
    console.log('authenticator not found in default export');
}
try {
    const { authenticator } = require('otplib');
    console.log('Named export authenticator:', !!authenticator);
} catch (e) {
    console.log('Named export failed');
}
