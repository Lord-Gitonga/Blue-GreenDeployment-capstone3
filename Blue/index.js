const express = require('express');

const app = express();

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        message: 'Application is running'
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.send('Blue-Green Deployment Demo Application');
});

// Listen on port 80
const PORT = 80;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
