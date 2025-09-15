import express from 'express';
import axios from 'axios';
import responseTime from 'response-time';
import { createClient } from 'redis';

const app = express();

const client = createClient({
    host: '127.0.0.1',
    port: 6379,
});

app.use(responseTime());

app.get('/characters', async (req, res) => {

    const reply = await client.get('characters')

    if (reply) {
        return res.json(JSON.parse(reply));
    }
    
    const { data } = await axios.get('https://rickandmortyapi.com/api/character')
    // const { data: { results } } = await axios.get('https://rickandmortyapi.com/api/character')

    const saveResults = await client.set('characters', JSON.stringify(data));
    console.log(saveResults);

    return res.status(200).json(data);
});

app.get('/characters/:id', async (req, res) => {
    const { id } = req.params;

    const reply = await client.get(`character-${id}`);

    if (reply) return res.json(JSON.parse(reply));

    const { data } = await axios.get(`https://rickandmortyapi.com/api/character/${id}`);

    const saveResult = await client.set(`character-${id}`, JSON.stringify(data));
    console.log(saveResult);

    return res.json(data);
    
})

app.get('/delete', async (req, res) => {
    await client.del('characters');
    await client.del('character-1');
    await client.del('character-2');
    res.send(200);
})

const main = async () => {
    await client.connect();
    app.listen(3000);
    console.log('Server running on port 3000');
}

main();