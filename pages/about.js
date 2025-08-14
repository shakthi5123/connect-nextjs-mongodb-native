// pages/about.js
import clientPromise from "../lib/mongodb";

export default function About({ myData }) {
  return (
    <div>
      <h1>About Me</h1>
      <p><strong>Name:</strong> {myData.name}</p>
      <p><strong>Age:</strong> {myData.age}</p>
      <p><strong>About:</strong> {myData.about}</p>
      <h3>Skills:</h3>
      <ul>
        {myData.skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

export async function getServerSideProps() {
  const client = await clientPromise;
  const db = client.db("mydatabase"); // your DB name
  const collection = db.collection("mycollection"); // your collection name

  const data = await collection.findOne({}); // get first document

  return {
    props: {
      myData: JSON.parse(JSON.stringify(data)), // fix ObjectId issue
    },
  };
}
