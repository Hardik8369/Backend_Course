const express = require("express");

const app = express();

const PORT = 5001;
app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`);
});

// GET, POST, PUT, DELETE
// http://localhost:5001/