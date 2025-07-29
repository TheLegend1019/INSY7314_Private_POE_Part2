module.exports = (req, res, next) => {
  const { fullName, idNumber, accountNumber } = req.body;
  if (!/^[a-zA-Z\s]+$/.test(fullName) ||
      !/^\d{13}$/.test(idNumber) ||
      !/^\d{10}$/.test(accountNumber)) {
    return res.status(400).json({ message: 'Invalid input format' });
  }
  next();
};
