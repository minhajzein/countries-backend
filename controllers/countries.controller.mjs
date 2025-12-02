import axios from "axios";

// Request only the fields we need to avoid the API's 'fields' validation
const API_URL = "https://restcountries.com/v3.1/all?fields=name,flags,region,capital,population,languages";

async function fetchCountries() {
    const response = await axios.get(API_URL);
    // avoid logging the full response (very large)
    return response.data;
}

// -------------------------------------------------------------
// LIST + SEARCH + FILTER + PAGINATION
// -------------------------------------------------------------
export const handleCountries = async (req, res) => {
    const { search, region, page = 1, limit = 20 } = req.query;

    try {
        const countries = await fetchCountries();

        let filtered = countries;

        // ---------------------------
        // SEARCH
        // ---------------------------
        if (search) {
            filtered = filtered.filter((c) =>
                c.name.common.toLowerCase().includes(search.toLowerCase())
            );
        }

        // ---------------------------
        // FILTER BY REGION
        // ---------------------------
        if (region) {
            filtered = filtered.filter((c) => c.region === region);
        }

        // ---------------------------
        // FORMAT LIST DATA
        // ---------------------------
        const mapped = filtered.map((c) => ({
            name: c.name.common,
            flag: c.flags.png,
            region: c.region,
        }));

        // ---------------------------
        // PAGINATION
        // ---------------------------
        const pg = parseInt(page);
        const lm = parseInt(limit);

        const start = (pg - 1) * lm;
        const end = start + lm;

        const paginatedData = mapped.slice(start, end);

        return res.json({
            total: mapped.length,
            page: pg,
            limit: lm,
            totalPages: Math.ceil(mapped.length / lm),
            data: paginatedData,
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to fetch countries" });
    }
};

// -------------------------------------------------------------
// SINGLE COUNTRY API (SEPARATE ENDPOINT)
// GET /api/countries/:name
// -------------------------------------------------------------
export const getSingleCountry = async (req, res) => {
    const { name } = req.params;

    try {
        const countries = await fetchCountries();

        const country = countries.find(
            (c) => c.name.common.toLowerCase() === name.toLowerCase()
        );

        if (!country) {
            return res.status(404).json({ message: "Country not found" });
        }

        return res.json({
            name: country.name.common,
            capital: country.capital?.[0] || "N/A",
            population: country.population,
            region: country.region,
            languages: country.languages ? Object.values(country.languages) : [],
            flag: country.flags.png,
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to fetch country" });
    }
};
