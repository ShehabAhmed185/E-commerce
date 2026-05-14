import React from "react";
import { useLocation } from "react-router-dom";

export default function Invoice() {

  const location = useLocation();

  const { shippingAddress, orderData } = location.state || {};

  return (

    <div className="md:w-1/2 mx-auto my-10 border shadow-lg rounded-lg p-8">

      <h2 className="text-4xl font-bold text-center mb-8 text-green-600">
        Invoice
      </h2>

      <div className="space-y-5 text-lg">

        <div className="flex justify-between border-b pb-2">
          <span className="font-bold">Details:</span>
          <span>{shippingAddress?.details}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="font-bold">Phone:</span>
          <span>{shippingAddress?.phone}</span>
        </div>

        <div className="flex justify-between border-b pb-2">
          <span className="font-bold">City:</span>
          <span>{shippingAddress?.city}</span>
        </div>

        

      </div>

    </div>

  );
}