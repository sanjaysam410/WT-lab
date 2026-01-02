const { MongoClient, ObjectId } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function deleteRecord() {
  try {
    await client.connect();
    const db = client.db("mydb");
    const collection = db.collection("testCollection");

    const result = await collection.deleteOne({
      _id: new ObjectId("691acb1df41c9628747151c2")
    });

    console.log(`Deleted ${result.deletedCount} document(s)`);
  } finally {
    await client.close();
  }
}

deleteRecord();