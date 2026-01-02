const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

const dbName = 'mydb';

async function run() {
  try {
    await client.connect();
    console.log('Connected successfully to MongoDB');

    const db = client.db(dbName);
    const collection = db.collection('testCollection');

    const result = await collection.insertOne({
      name: 'VII-Sem',
      department: 'CSE',
      addr: 'hyd'
    });

    console.log('Document inserted with _id:', result.insertedId);
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

run();