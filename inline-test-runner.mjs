import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import countryRoutes from './routes/countries.router.mjs';
import axios from 'axios';

const PORT = 5001;

async function startServer() {
    const app = express();
    app.use(express.urlencoded({ extended: true }));
    app.use(morgan('dev'));
    app.use(cors());
    app.use(express.json());
    app.use('/api/v1/countries', countryRoutes);

    return new Promise((resolve, reject) => {
        const srv = app.listen(PORT, () => resolve(srv));
        srv.on('error', reject);
    });
}

(async () => {
    let srv;
    try {
        srv = await startServer();
        console.log('Inline test server running on', PORT);

        const BASE = `http://localhost:${PORT}/api/v1/countries`;

        console.log('Test 1: GET / (default)');
        const r1 = await axios.get(BASE);
        console.log('Status:', r1.status, 'total:', r1.data.total, 'items returned:', r1.data.data.length);

        console.log('\nTest 2: GET ?search=uni');
        const r2 = await axios.get(BASE, { params: { search: 'uni' } });
        console.log('Status:', r2.status, 'matching total:', r2.data.total);

        console.log('\nTest 3: GET /Canada');
        const r3 = await axios.get(`${BASE}/Canada`);
        console.log('Status:', r3.status, 'country:', r3.data.name);

        console.log('\nTest 4: GET /ThisCountryDoesNotExist (expect 404)');
        try {
            await axios.get(`${BASE}/ThisCountryDoesNotExist`);
        } catch (err) {
            if (err.response) {
                console.log('Status:', err.response.status, 'Body:', err.response.data);
            } else {
                console.log('Error:', err.toString());
            }
        }

        console.log('\nAll inline tests completed successfully.');
    } catch (err) {
        console.error('Inline test runner error:');
        console.error(err && err.toString ? err.toString() : err);
        if (err && err.response) console.error('Resp:', err.response.data);
        process.exitCode = 1;
    } finally {
        if (srv) srv.close(() => console.log('Server closed'));
    }
})();
