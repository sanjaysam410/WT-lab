const { MongoClient, ObjectId } = require("mongodb");

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

async function findRecord() {
  try {
    await client.connect();
    const db = client.db("mydb");
    const collection = db.collection("testCollection");

    const result = await collection.findOne({
      _id: new ObjectId("691acb3468489f0fa3014fc6")
    });

    console.log("Found record:", result);
  } finally {
    await client.close();
  }
}

findRecord();