const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  place: String,
  date: String
});

module.exports = mongoose.model("Booking", bookingSchema);

const Booking = require("./models/Booking");

app.post("/book", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();   // 👈 MongoDB save

    res.send("Booking saved to MongoDB 🎉");
  } catch (err) {
    res.status(500).send("Error saving booking");
  }
});
