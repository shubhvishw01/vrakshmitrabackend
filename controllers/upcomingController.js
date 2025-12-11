import UpcomingEvent from "../models/UpcomingEvent.js";


// Add Event
export const addUpcomingEvent = async (req, res) => {
  try {
    const event = await UpcomingEvent.create(req.body);
    res.json({ success: true, data: event });
  } catch (err) {
    console.log("BODY =>", req.body);
    res.status(500).json({ error: err.message });
  }
};

// Get All Events
export const getUpcomingEvents = async (req, res) => {
  try {
    const events = await UpcomingEvent.find();
    res.json(events);
  } catch (err) {
    console.log("BODY =>", req.body);
    res.status(500).json({ error: err.message });
  }
};


// Delete Event
export const deleteUpcomingEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedEvent = await UpcomingEvent.findByIdAndDelete(id);
    if (!deletedEvent) {
      return res.status(404).json({ error: "Event not found" });
    }
    res.json({ success: true, data: deletedEvent });
  } catch (err) {
    console.log("BODY =>", req.body);
    res.status(500).json({ error: err.message });
  }
};  

// Update Event
export const updateUpcomingEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedEvent = await UpcomingEvent.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedEvent) {
      return res.status(404).json({ error: "Event not found" });
    } 
    res.json({ success: true, data: updatedEvent });
  } catch (err) {
    console.log("BODY =>", req.body);
    res.status(500).json({ error: err.message });
  }
};