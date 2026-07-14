"use client";

import { db } from "@/lib/firebase";
import { addDoc, collection } from "firebase/firestore";


export default function Dashboard(){

  const requestRefill = async()=>{

    await addDoc(
      collection(db,"refills"),
      {
        userId:"X6HLvHbKl3grkuETRj7g",
        patientName:"mahi",
        medication:"GLP-1",
        status:"pending"
      }
    );


    alert("Refill Requested");
  }



  return(
    <div>

      <h1>
        Patient Dashboard
      </h1>


      <h2>
        Medication: GLP-1
      </h2>


      <p>
        Prescription Status: rx-sent
      </p>


      <button
        onClick={requestRefill}
      >
        Request Refill
      </button>


    </div>
  )
}