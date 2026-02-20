const express = require("express");
const app = express();

app.use(express.json());

// routes
const userRoutes = require("./routes/users.routes");
app.use("/users", userRoutes);

// error handler
const { errorHandler } = require("./middleware/error.middleware");
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));