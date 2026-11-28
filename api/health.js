module.exports = (req, res) => {
  res.status(200).json({
    success: true,
    message: "The Cafe Town Backend is Working!"
  });
};
