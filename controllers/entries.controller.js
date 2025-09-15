import Entry from '../models/Entry.js';

//  Create new entry

export const createEntry = async (req, res) => {
    const { date, content } = req.body;

    if (!date || !content) {
        return res.status(400).json({ message: 'Date and content are required' });
    }

    const entry = await Entry.create({
        userId: req.user._id,
        date,
        content
    });

    res.status(201).json(entry);
};

// Get all entries of logged-in user, sorted by date descending

export const getEntries = async (req, res) => {
    const entries = await Entry.find({ userId: req.user._id }).sort({ date: -1 });
    res.json(entries);
};

// Update entry

export const updateEntry = async (req, res) => {
    const { content } = req.body;

    const entry = await Entry.findById(req.params.id);

    if (!entry) return res.status(404).json({ message: 'Entry not found' });
    if (entry.userId.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
    }

    entry.content = content || entry.content;
    const updatedEntry = await entry.save();
    res.json(updatedEntry);
};

// Delete entry

export const deleteEntry = async (req, res) => {
    const entry = await Entry.findById(req.params.id);

    if (!entry) return res.status(404).json({ message: 'Entry not found' });
    if (entry.userId.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
    }

    await entry.deleteOne(); // fixed here
    res.json({ message: 'Entry removed' });
};

