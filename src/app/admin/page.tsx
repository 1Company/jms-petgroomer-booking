'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Booking {
  id: string;
  petName: string;
  ownerName: string;
  service: string;
  date: string;
  time: string;
  price: number;
  status: string;
  notes?: string;
}

// Demo data
const DEMO_BOOKINGS: Booking[] = [
  { id: '1', petName: 'Max', ownerName: 'Jan de Vries', service: 'Volledig Trimmen', date: '2026-02-08', time: '09:00', price: 45, status: 'confirmed', notes: 'Grote labrador, rustig' },
  { id: '2', petName: 'Bella', ownerName: 'Maria Jansen', service: 'Wassen & Föhnen', date: '2026-02-08', time: '11:00', price: 25, status: 'confirmed' },
  { id: '3', petName: 'Charlie', ownerName: 'Peter Bakker', service: 'Volledig Trimmen', date: '2026-02-08', time: '14:00', price: 35, status: 'pending', notes: 'Bang voor föhn!' },
  { id: '4', petName: 'Luna', ownerName: 'Anna Smit', service: 'Nagels Knippen', date: '2026-02-09', time: '10:00', price: 10, status: 'confirmed' },
  { id: '5', petName: 'Rocky', ownerName: 'Tom van Dijk', service: 'Volledig Trimmen', date: '2026-02-09', time: '13:00', price: 55, status: 'confirmed', notes: 'Grote Duitse herder' },
];

export default function AdminPage() {
  const [selectedDate, setSelectedDate] = useState('2026-02-08');
  const [bookings] = useState<Booking[]>(DEMO_BOOKINGS);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const todayBookings = bookings.filter(b => b.date === selectedDate);
  const totalRevenue = todayBookings.reduce((sum, b) => sum + b.price, 0);

  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-green-100 text-green-800',
    completed: 'bg-blue-100 text-blue-800',
    cancelled: 'bg-red-100 text-red-800',
    no_show: 'bg-gray-100 text-gray-800',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-purple-600">🐕 TrimBoek</h1>
            <span className="text-gray-500">|</span>
            <span className="text-gray-600">Demo Trimsalon</span>
          </div>
          <div className="flex items-center gap-4">
            <Link 
              href="/book/demo"
              className="text-sm text-purple-600 hover:underline"
              target="_blank"
            >
              📱 Boekingslink
            </Link>
            <button className="text-gray-500 hover:text-gray-700">
              ⚙️ Instellingen
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-sm text-gray-500">Vandaag</div>
            <div className="text-2xl font-bold">{todayBookings.length}</div>
            <div className="text-sm text-gray-500">afspraken</div>
          </div>
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-sm text-gray-500">Omzet vandaag</div>
            <div className="text-2xl font-bold text-green-600">€{totalRevenue}</div>
          </div>
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-sm text-gray-500">Wachtend</div>
            <div className="text-2xl font-bold text-yellow-600">
              {bookings.filter(b => b.status === 'pending').length}
            </div>
            <div className="text-sm text-gray-500">te bevestigen</div>
          </div>
          <div className="bg-white rounded-lg p-4 border">
            <div className="text-sm text-gray-500">Deze week</div>
            <div className="text-2xl font-bold">{bookings.length}</div>
            <div className="text-sm text-gray-500">totaal</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Calendar/Agenda */}
          <div className="col-span-2 bg-white rounded-lg border">
            <div className="p-4 border-b flex justify-between items-center">
              <h2 className="font-semibold">Agenda</h2>
              <div className="flex items-center gap-2">
                <button className="p-1 hover:bg-gray-100 rounded">←</button>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={e => setSelectedDate(e.target.value)}
                  className="border rounded px-2 py-1"
                />
                <button className="p-1 hover:bg-gray-100 rounded">→</button>
              </div>
            </div>

            <div className="p-4">
              {todayBookings.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  Geen afspraken op deze dag
                </div>
              ) : (
                <div className="space-y-3">
                  {todayBookings.map(booking => (
                    <div
                      key={booking.id}
                      onClick={() => setSelectedBooking(booking)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                        selectedBooking?.id === booking.id 
                          ? 'border-purple-500 bg-purple-50' 
                          : 'border-gray-200 hover:border-purple-200'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-semibold">{booking.time} - {booking.petName}</div>
                          <div className="text-sm text-gray-500">{booking.service}</div>
                          <div className="text-sm text-gray-500">{booking.ownerName}</div>
                        </div>
                        <div className="text-right">
                          <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${statusColors[booking.status]}`}>
                            {booking.status === 'pending' ? 'Wachtend' : 
                             booking.status === 'confirmed' ? 'Bevestigd' : booking.status}
                          </span>
                          <div className="text-purple-600 font-bold mt-1">€{booking.price}</div>
                        </div>
                      </div>
                      {booking.notes && (
                        <div className="mt-2 text-sm bg-yellow-50 text-yellow-800 px-2 py-1 rounded">
                          ⚠️ {booking.notes}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Quick Actions */}
            <div className="bg-white rounded-lg border p-4">
              <h3 className="font-semibold mb-3">Snelle acties</h3>
              <div className="space-y-2">
                <button className="w-full py-2 px-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
                  + Nieuwe afspraak
                </button>
                <button className="w-full py-2 px-4 border rounded-lg hover:bg-gray-50 transition">
                  📅 Beschikbaarheid instellen
                </button>
                <button className="w-full py-2 px-4 border rounded-lg hover:bg-gray-50 transition">
                  💰 Prijzen aanpassen
                </button>
              </div>
            </div>

            {/* Selected Booking Details */}
            {selectedBooking && (
              <div className="bg-white rounded-lg border p-4">
                <h3 className="font-semibold mb-3">Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Hond</span>
                    <span className="font-medium">{selectedBooking.petName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Eigenaar</span>
                    <span className="font-medium">{selectedBooking.ownerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Dienst</span>
                    <span className="font-medium">{selectedBooking.service}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Prijs</span>
                    <span className="font-medium text-purple-600">€{selectedBooking.price}</span>
                  </div>
                </div>
                
                {selectedBooking.notes && (
                  <div className="mt-4 p-2 bg-yellow-50 rounded text-sm text-yellow-800">
                    <strong>Notitie:</strong> {selectedBooking.notes}
                  </div>
                )}

                <div className="mt-4 space-y-2">
                  {selectedBooking.status === 'pending' && (
                    <button className="w-full py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
                      ✓ Bevestigen
                    </button>
                  )}
                  <button className="w-full py-2 border rounded-lg hover:bg-gray-50">
                    ✏️ Bewerken
                  </button>
                  <button className="w-full py-2 border border-red-200 text-red-600 rounded-lg hover:bg-red-50">
                    ✕ Annuleren
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
