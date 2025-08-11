
import React from 'react';

const flightsDemo = [
  { id: 1, from: 'NYC', to: 'LAX', date: '2025-09-01', price: '$250' },
  { id: 2, from: 'LAX', to: 'SFO', date: '2025-09-05', price: '$120' },
];

const hotelsDemo = [
  { id: 1, name: 'Sunset Hotel', city: 'Los Angeles', price: '$100/night' },
  { id: 2, name: 'Bayview Inn', city: 'San Francisco', price: '$150/night' },
];

export default function App() {
  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Destiny Travel Agent (Demo)</h1>
      
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Flight Options</h2>
        <ul className="list-disc list-inside">
          {flightsDemo.map(flight => (
            <li key={flight.id}>
              {flight.from} → {flight.to} on {flight.date} — {flight.price}
            </li>
          ))}
        </ul>
      </section>
      
      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Hotel Options</h2>
        <ul className="list-disc list-inside">
          {hotelsDemo.map(hotel => (
            <li key={hotel.id}>
              {hotel.name} in {hotel.city} — {hotel.price}
            </li>
          ))}
        </ul>
      </section>
      
      <footer className="text-center mt-10 text-gray-500">
        &copy; 2025 Destiny Travel Agent
      </footer>
    </div>
  );
}
