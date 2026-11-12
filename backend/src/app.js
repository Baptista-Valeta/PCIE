import dotenv from 'dotenv';
dotenv.config();

import express from 'express';

const PORT = process.env.PORT || 5000;

const app = express();

app.get('/', (req, res) => {
    console.log('/')
    res.json({
            message: 'Server running successfully',
            status: 'online',
            service: 'PCIE - Platform Comunication and Information School',
        });
})

app.listen(PORT, () => {
    console.log('Server running on port', PORT);
});