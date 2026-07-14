"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  addDoc
} from "firebase/firestore";


export default function AdminPage() {

  const [users, setUsers] = useState<any[]>([]);


  const fetchApplications = async () => {

    const snapshot = await getDocs(
      collection(db, "applications")
    );

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));

    setUsers(data);
  };


  useEffect(() => {
    fetchApplications();
  }, []);



const approveUser = async (user:any) => {

  // update application status
  await updateDoc(
    doc(db,"applications",user.id),
    {
      status:"approved"
    }
  );


  // create prescription
  await addDoc(
    collection(db,"prescriptions"),
    {
      userId: user.id,
      patientName: user.name,
      medication: "GLP-1",
      status: "rx-sent",
      crmTag:"rx-sent"
    }
  );


  fetchApplications();
};



  return (
    <div>

      <h1>
        Doctor Dashboard
      </h1>


      {
        users.map((user)=>(
          <div key={user.id}>

            <h2>
              Name: {user.name}
            </h2>

            <p>
              Age: {user.age}
            </p>

            <p>
              Status: {user.status}
            </p>


            <button
              onClick={()=>approveUser(user)}
            >
              Approve
            </button>


            <hr/>

          </div>
        ))
      }


    </div>
  );
}