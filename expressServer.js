/* //expressServer.js */

// **********************
// NodeJS w/ Express
// CRUD Practice Routes
// ******************

const express = require("express")
const app = express()
const port = 3000

/* Middleware */
app.use(express.json());

/* Routes */

// GET
app.get('/', (req, res) => {
    res.send({
        message: "GET Request Success"
    });
})

// POST
app.post("/items", (req, res ) => {
    res.json({
        message: "POST request Success",
        data: req.body
    });
});


// PUT
app.put("/items/:id", (req, res) => {
    res.json({
        message: "PUT request Success",
        id: req.params.id,
        data: req.body,
    });
});

// DELETE
app.delete("/items/:id", (req, res) => {
    res.json({
        message: "DELETE request Success",
        id: req.params.id
    });
});


/* Start Server */

app.listen(port, () => {
    console.log(`Server on port ${port}`)
})