import axios from "axios";

async function run() {
    try {
        const url = "https://restcountries.com/v3.1/all?fields=name,flags,region,capital,population,languages";
        const r = await axios.get(url, { timeout: 10000 });
        console.log('Fetched restcountries:', r.status, 'items:', Array.isArray(r.data) ? r.data.length : typeof r.data);
    } catch (err) {
        console.error('Fetch error:', err.toString());
        if (err.response) console.error('Status:', err.response.status, 'Body:', err.response.data);
    }
}

run();
