const express = require('express');
const path = require('path');
const notes = require('./notes.json');

const app = express();
const PORT = 3000;
const clientRoot = path.join(__dirname, '..');

app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
});

app.use('/css', express.static(path.join(clientRoot, 'css'), { dotfiles: 'ignore' }));

app.get(['/', '/index.html'], (req, res) => {
    res.sendFile(path.join(clientRoot, 'index.html'));
});

app.get('/script.js', (req, res) => {
    res.sendFile(path.join(clientRoot, 'script.js'));
});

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

app.use('/api', (req, res) => {
    res.status(404).json({ error: 'Ендпоінт API не знайдено' });
});

app.use((req, res) => {
    res.status(404).send('Not Found');
});

app.listen(PORT, () => {
    console.log(`Сервер запущено на http://localhost:${PORT}`);
});