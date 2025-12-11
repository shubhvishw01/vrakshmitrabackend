import PreviousEvents from "../models/PreviousEvents.js";

// ADD Event
export const addPreviousEvent = async (req, res) => {
  try {
    const { place, date, desc } = req.body;

    const newEvent = new PreviousEvents({
      place,
      date,
      desc,
      image: req.file ? "/uploads/previousEvents/" + req.file.filename : "",
    });

    await newEvent.save();
    res.json({ success: true, data: newEvent });
  } catch (err) {
    console.log("ADD ERROR =>", err);
    res.status(500).json({ error: err.message });
  }
};


// GET All Events
export const getPreviousEvents = async (req, res) => {
  try {
    const events = await PreviousEvents.find();
    res.json(events);
  } catch (err) {
    console.log("GET ERROR =>", err);
    res.status(500).json({ error: err.message });
  }
};


// DELETE Event
export const deletePreviousEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedEvent = await PreviousEvents.findByIdAndDelete(id);

    if (!deletedEvent) {
      return res.status(404).json({ error: "Event not found" });
    }

    res.json({ success: true, data: deletedEvent });
  } catch (err) {
    console.log("DELETE ERROR =>", err);
    res.status(500).json({ error: err.message });
  }
};


// UPDATE Event
export const updatePreviousEvent = async (req, res) => {
  try {
    const { id } = req.params;

    let updateData = {
      place: req.body.place,
      date: req.body.date,
      desc: req.body.desc,
    };

    // Yadi image update ki ja rahi ho
    if (req.file) {
      updateData.image = "/uploads/previousEvents/" + req.file.filename;
    }

    const updatedEvent = await PreviousEvents.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!updatedEvent) {
      return res.status(404).json({ error: "Event not found" });
    }

    res.json({ success: true, data: updatedEvent });
  } catch (err) {
    console.log("UPDATE ERROR =>", err);
    res.status(500).json({ error: err.message });
  }
};
