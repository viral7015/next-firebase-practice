"use client";

import { db } from "@/lib/firebase";
import { doc, updateDoc } from "firebase/firestore";

export default function CheckoutPage() {

  const handlePayment = async () => {

    // practice mate fixed user id
    const applicationId = "X6HLvHbKl3grkuETRj7g";

    const ref = doc(
      db,
      "applications",
      applicationId
    );

    await updateDoc(ref, {
      paymentStatus: "paid",
      status: "payment-completed"
    });

    alert("Payment Successful");
  };


  return (
    <div>

      <h1>
        GLP-1 Weight Loss Checkout
      </h1>

      <h2>
        Price: $99
      </h2>


      <button onClick={handlePayment}>
        Pay Now
      </button>

    </div>
  );
}