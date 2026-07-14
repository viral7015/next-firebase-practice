import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

interface User {
  id: string;
  name: string;
  age: number;
}

export default async function Home() {
  const usersCollection = collection(db, "users");
  const usersSnapshot = await getDocs(usersCollection);

  const users: User[] = usersSnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  } as User));

  return (
    <div>
      <h1>Firebase Users</h1>

      {users.map((user) => (
        <div key={user.id}>
          <p>ID: {user.id}</p>
          <p>Name: {user.name}</p>
          <p>Age: {user.age}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}