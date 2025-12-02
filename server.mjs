import express from "express";
import cors from "cors";
import countryRoutes from "./routes/countries.router.mjs";
import morgan from "morgan";

const app = express();


app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

app.use("/api/v1/countries", countryRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
