const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function findRecords() {
  try {
    await client.connect();
    const db = client.db("mydb");
    const collection = db.collection("testCollection");

    const cursor = collection.find({});
    const results = await cursor.toArray();

    console.log("Found records:", results);
  } finally {
    await client.close();
  }
}

findRecords();