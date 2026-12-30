// Start the server first, then run: npm test
import assert from 'node:assert';

const URL = 'http://localhost:5000/api/expenses';
const send = (method, url, body) =>
  fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

const added = await send('POST', URL, { title: 'Test', amount: 10 });
assert.equal(added.status, 201);
const { _id } = await added.json();

const list = await (await fetch(URL)).json();
assert.ok(list.some((e) => e._id === _id));

assert.equal((await send('PUT', `${URL}/${_id}`, { title: 'Test', amount: 20 })).status, 200);
assert.equal((await send('POST', URL, { title: '', amount: -1 })).status, 400);
assert.equal((await send('DELETE', `${URL}/${_id}`)).status, 200);

console.log('All tests passed');
