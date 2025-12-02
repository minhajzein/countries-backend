import express from "express";
import {
    handleCountries,
    getSingleCountry
} from "../controllers/countries.controller.mjs";

const router = express.Router();

router.get("/", handleCountries);
router.get("/:name", getSingleCountry);

export default router;
