"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  getDocs,
  doc,
  getDoc,
} from "firebase/firestore";

export default function FAQ() {
  const [hero, setHero] = useState<any>(null);
  const [faqs, setFaqs] = useState<any[]>([]);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      // Hero Section
      const heroSnap = await getDoc(doc(db, "pageSections", "faqHero"));
      setHero(heroSnap.data());

      // FAQs
      const faqSnap = await getDocs(collection(db, "faqs"));

      const faqData = await Promise.all(
        faqSnap.docs.map(async (faqDoc) => {
          // Fetch Subcollection
          const subSnap = await getDocs(
            collection(db, "faqs", faqDoc.id, "Collection")
          );

        const subData = await Promise.all(
  subSnap.docs.map(async (subDoc) => {

    const detailsSnap = await getDocs(
      collection(
        db,
        "faqs",
        faqDoc.id,
        "Collection",
        subDoc.id,
        "details"
      )
    );

    const details = detailsSnap.docs.map((detailDoc) => ({
      id: detailDoc.id,
      ...detailDoc.data(),
    }));

    return {
      id: subDoc.id,
      ...subDoc.data(),
      details,
    };
  })
);

          return {
            id: faqDoc.id,
            ...faqDoc.data(),
            subCollection: subData,
          };
        })
      );

      setFaqs(faqData);
    };

    fetchData();
  }, []);

  if (!hero) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-10">

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden grid md:grid-cols-2 mb-12">

        <div className="bg-blue-100 h-80 flex items-center justify-center">
          Image Here
        </div>

        <div className="flex flex-col justify-center p-10">
          <h1 className="text-4xl font-bold mb-5">
            {hero.title}
          </h1>

          <p className="text-gray-600 text-lg">
            {hero.description}
          </p>
        </div>
      </div>

      {/* FAQ */}
      <h2 className="text-3xl font-bold text-center mb-8">
        Frequently Asked Questions
      </h2>

      <div className="max-w-3xl mx-auto">
        {faqs.map((faq, index) => (
          <div
            key={faq.id}
            className="bg-white rounded-xl shadow mb-4 p-5"
          >
            <button
              className="w-full flex justify-between text-left font-semibold text-lg"
              onClick={() =>
                setOpen(open === index ? null : index)
              }
            >
              {faq.question}

              <span>{open === index ? "−" : "+"}</span>
            </button>

            {open === index && (
              <div className="mt-4">

                {/* Answer */}
                <p className="text-gray-600 mb-4">
                  {faq.answer}
                </p>

                {/* Subcollection */}
                {faq.subCollection.length > 0 && (
                  <div className="border-t pt-4">
                    <h4 className="font-semibold mb-2">
                      Collection Data
                    </h4>

                    {faq.subCollection.map((item: any) => (
                      <div
                        key={item.id}
                        className="bg-gray-100 rounded-lg p-3 mb-2"
                      >
                        <p>
                          <strong>ID:</strong> {item.id}
                        </p>

                        {Object.entries(item).map(([key, value]) => {
                          if (key === "id") return null;

                          return (
                            <p key={key}>
                              <strong>{key}:</strong>{" "}
                              {String(value)}
                            </p>    
                          );
                        })}
                        {item.details?.length > 0 && (
                            <div className="mt-3 ml-4 border-l-2 pl-3">

                                <h5 className="font-semibold mb-2">Details</h5>

                                {item.details.map((detail: any) => (
                                <div key={detail.id} className="mb-2">

                                    <p>
                                    <strong>Title:</strong> {detail.title}
                                    </p>

                                    <p>
                                    <strong>Description:</strong> {detail.desription}
                                    </p>

                                </div>
                                ))}

                            </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}