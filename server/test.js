// Start the server first, then run: npm test
import assert from 'node:assert';

const URL = 'http://localhost:5000/api/expenses';
const send = (method, url, body) =>
  fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

// Add an expense with no category — the server should default it to Other
const added = await send('POST', URL, { title: 'Test', amount: 10 });
assert.equal(added.status, 201);
const { _id } = await added.json();

const list = await (await fetch(URL)).json();
const saved = list.find((e) => e._id === _id);
assert.ok(saved);
assert.equal(saved.category, 'Other');

// Update without sending a category — the saved category must stay
const updated = await send('PUT', `${URL}/${_id}`, { title: 'Test', amount: 20 });
assert.equal(updated.status, 200);
assert.equal((await updated.json()).category, 'Other');

// A category must be Food, Travel or Other
assert.equal((await send('POST', URL, { title: 'Test', amount: 10, category: 'Games' })).status, 400);

// Add an expense with a category and check it is saved
const travel = await send('POST', URL, { title: 'Bus ticket', amount: 15, category: 'Travel' });
assert.equal(travel.status, 201);
const { _id: travelId, category } = await travel.json();
assert.equal(category, 'Travel');

assert.equal((await send('POST', URL, { title: '', amount: -1 })).status, 400);
assert.equal((await send('DELETE', `${URL}/${_id}`)).status, 200);
assert.equal((await send('DELETE', `${URL}/${travelId}`)).status, 200);

console.log('All tests passed');
