import axios from "axios";

const BASE = "http://localhost:5000/api/v1/countries";

async function run() {
    try {
        console.log("Test 1: GET /api/v1/countries (default)");
        const r1 = await axios.get(BASE);
        console.log("Status:", r1.status);
        console.log("Total:", r1.data.total);
        console.log("Returned items:", r1.data.data.length);

        console.log("\nTest 2: GET /api/v1/countries?search=uni");
        const r2 = await axios.get(BASE, { params: { search: "uni" } });
        console.log("Status:", r2.status);
        console.log("Total matching:", r2.data.total);
        console.log("Sample items:", r2.data.data.slice(0, 5));

        console.log("\nTest 3: GET /api/v1/countries/Canada");
        const r3 = await axios.get(`${BASE}/Canada`);
        console.log("Status:", r3.status);
        console.log("Country:", r3.data);

        console.log("\nTest 4: GET /api/v1/countries/ThisCountryDoesNotExist (expect 404)");
        try {
            await axios.get(`${BASE}/ThisCountryDoesNotExist`);
        } catch (err) {
            if (err.response) {
                console.log("Status:", err.response.status);
                console.log("Body:", err.response.data);
            } else {
                console.error(err.message);
            }
        }

        console.log("\nAll tests completed.");
    } catch (err) {
        console.error("Test script error:", err.message);
        if (err.response) console.error(err.response.data);
        process.exit(1);
    }
}

run();
