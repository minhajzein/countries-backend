import http from 'http';

const options = {
    hostname: '127.0.0.1',
    port: 5000,
    path: '/api/v1/countries',
    method: 'GET',
};

const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        console.log('BODY LEN:', data.length);
    });
});

req.on('error', (e) => {
    console.error('problem with request:', e.message);
});

req.end();
