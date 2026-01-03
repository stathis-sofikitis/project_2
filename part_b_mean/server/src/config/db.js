const { MongoClient, ServerApiVersion } = require("mongodb");
const uri = process.env.MONGO_URI || `mongodb+srv://sofikitisstathis_db_user:nilPePC62Bg6LOV1@cluster0.9zzq7pp.mongodb.net/?retryWrites=true&w=majority`;
const client = new MongoClient(uri, {
serverApi: {
version: ServerApiVersion.v1,
strict: true,
deprecationErrors: true,
},
});

async function getComments() {
  try {
    await client.connect();
    const db = client.db(process.env.DB_NAME || 'sample_mflix');
    const collection = db.collection('comments');
    const comments = await collection.find({}).limit(10).toArray();
    return comments;
  } catch (err) {
    console.error('Error fetching comments:', err);
    throw err;
  } finally {
    await client.close();
  }
}

module.exports = { getComments };