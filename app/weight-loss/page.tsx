"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { addDoc, collection } from "firebase/firestore";

export default function WeightLossPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    weight: "",
    height: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await addDoc(collection(db, "applications"), {
      ...formData,
      status: "pending",
      createdAt: new Date(),
    });

    alert("Application submitted!");

    setFormData({
      name: "",
      email: "",
      age: "",
      weight: "",
      height: "",
    });
  };

  return (
    <div>
      <h1>Weight Loss Consultation</h1>

      <form onSubmit={handleSubmit}>

        <input
          placeholder="Name"
          value={formData.name}
          onChange={(e) =>
            setFormData({...formData, name:e.target.value})
          }
        />

        <input
          placeholder="Email"
          value={formData.email}
          onChange={(e) =>
            setFormData({...formData, email:e.target.value})
          }
        />

        <input
          placeholder="Age"
          value={formData.age}
          onChange={(e) =>
            setFormData({...formData, age:e.target.value})
          }
        />

        <input
          placeholder="Weight"
          value={formData.weight}
          onChange={(e) =>
            setFormData({...formData, weight:e.target.value})
          }
        />

        <input
          placeholder="Height"
          value={formData.height}
          onChange={(e) =>
            setFormData({...formData, height:e.target.value})
          }
        />

        <button type="submit">
          Submit
        </button>

      </form>
    </div>
  );
}