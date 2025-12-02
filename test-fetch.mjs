import axios from "axios";

async function run() {
    try {
        const r = await axios.get("https://restcountries.com/v3.1/all", { timeout: 10000 });
        console.log('Fetched restcountries:', r.status, 'items:', Array.isArray(r.data) ? r.data.length : typeof r.data);
    } catch (err) {
        console.error('Fetch error:', err.message);
        if (err.response) console.error('Status:', err.response.status, 'Body:', err.response.data);
    }
}

run();
