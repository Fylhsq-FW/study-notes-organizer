const express = require('express');
const path = require('path');
const notes = require('./notes.json');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, '..')));

app.get('/api/notes', (req, res) => {
    const { subject } = req.query;

    if (subject) {
        const filtered = notes.filter(
            (note) => note.subject.toLowerCase() === subject.toLowerCase()
        );
        return res.json(filtered);
    }

    res.json(notes);
});

app.get('/api/notes/:id', (req, res) => {
    const note = notes.find((item) => String(item.id) === req.params.id);

    if (!note) {
        return res.status(404).json({ error: 'Конспект не знайдено' });
    }

    res.json(note);
});

// Загальний обробник невідомих маршрутів API (Крок 10)
app.use('/api', (req, res) => {
    res.status(404).json({ error: 'Ендпоінт API не знайдено' });
});

app.listen(PORT, () => {
    console.log(`Сервер запущено на http://localhost:${PORT}`);
});