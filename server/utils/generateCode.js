const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export const generateTrackingCode = (length = 8) => {
  let value = "";
  for (let i = 0; i < length; i += 1) {
    value += letters[Math.floor(Math.random() * letters.length)];
  }
  return value;
};

export const generateOrderNumber = () => {
  const stamp = Date.now().toString().slice(-6);
  const random = Math.floor(1000 + Math.random() * 9000);
  return `PJE-${stamp}${random}`;
};
