import axios from 'axios';

const BASE = 'http://localhost:5000/api/v1/countries';

(async () => {
    try {
        const r = await axios.get(BASE, { timeout: 15000 });
        console.log('Status', r.status);
        console.log('Body keys:', Object.keys(r.data));
    } catch (err) {
        console.error('Error toString():', err.toString());
        console.error('Error message:', err.message);
        if (err.stack) console.error('Stack:', err.stack.split('\n').slice(0, 5).join('\n'));
        if (err.response) {
            console.error('Response status:', err.response.status);
            console.error('Response data:', err.response.data);
        }
    }
})();
