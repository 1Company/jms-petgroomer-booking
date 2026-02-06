'use client';

import { useState, useEffect } from 'react';

interface Service {
  id: string;
  name: string;
  description: string | null;
  duration: number;
  priceSmall: number;
  priceMedium: number;
  priceLarge: number;
}

interface TimeSlot {
  time: string;
  available: boolean;
}

const DOG_SIZES = [
  { id: 'small', label: 'Klein (< 10kg)', description: 'Chihuahua, Maltezer, Yorkshire' },
  { id: 'medium', label: 'Middel (10-25kg)', description: 'Beagle, Cocker Spaniel, Border Collie' },
  { id: 'large', label: 'Groot (> 25kg)', description: 'Labrador, Golden Retriever, Duitse Herder' },
];

// Demo services
const DEMO_SERVICES: Service[] = [
  { id: '1', name: 'Volledig Trimmen', description: 'Wassen, knippen, föhnen, nagels', duration: 90, priceSmall: 35, priceMedium: 45, priceLarge: 55 },
  { id: '2', name: 'Wassen & Föhnen', description: 'Shampoo, conditioner, föhnen', duration: 45, priceSmall: 20, priceMedium: 25, priceLarge: 30 },
  { id: '3', name: 'Nagels Knippen', description: 'Nagels netjes bijknippen', duration: 15, priceSmall: 10, priceMedium: 10, priceLarge: 12 },
];

export default function BookingPage({ params }: { params: { slug: string } }) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [dogSize, setDogSize] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [petInfo, setPetInfo] = useState({
    name: '',
    breed: '',
    notes: '',
  });
  const [ownerInfo, setOwnerInfo] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  // Generate available dates (next 14 days, excluding Sundays)
  const availableDates = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);
    return date;
  }).filter(d => d.getDay() !== 0); // Exclude Sundays

  // Generate time slots
  const timeSlots: TimeSlot[] = [
    { time: '09:00', available: true },
    { time: '10:00', available: true },
    { time: '11:00', available: false }, // Demo: unavailable
    { time: '12:00', available: true },
    { time: '13:00', available: true },
    { time: '14:00', available: true },
    { time: '15:00', available: false },
    { time: '16:00', available: true },
  ];

  const getPrice = () => {
    if (!selectedService || !dogSize) return 0;
    switch (dogSize) {
      case 'small': return selectedService.priceSmall;
      case 'medium': return selectedService.priceMedium;
      case 'large': return selectedService.priceLarge;
      default: return 0;
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500));
    setIsSubmitting(false);
    setIsComplete(true);
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-2xl font-bold mb-2">Boeking Bevestigd!</h1>
          <p className="text-gray-600 mb-6">
            Je ontvangt een bevestiging op {ownerInfo.email}
          </p>
          <div className="bg-purple-50 rounded-lg p-4 text-left">
            <p className="font-semibold">{selectedService?.name}</p>
            <p className="text-gray-600">{petInfo.name} ({dogSize})</p>
            <p className="text-gray-600">{selectedDate} om {selectedTime}</p>
            <p className="text-purple-600 font-bold mt-2">€{getPrice()}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-purple-600 text-white py-6">
        <div className="max-w-2xl mx-auto px-4">
          <h1 className="text-2xl font-bold">🐕 {params.slug === 'demo' ? 'Demo Trimsalon' : params.slug}</h1>
          <p className="text-purple-200">Boek je afspraak online</p>
        </div>
      </div>

      {/* Progress */}
      <div className="max-w-2xl mx-auto px-4 py-4">
        <div className="flex justify-between mb-8">
          {['Dienst', 'Datum & Tijd', 'Jouw Hond', 'Bevestigen'].map((label, i) => (
            <div key={i} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                step > i + 1 ? 'bg-green-500 text-white' :
                step === i + 1 ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                {step > i + 1 ? '✓' : i + 1}
              </div>
              {i < 3 && <div className={`w-12 h-1 mx-1 ${step > i + 1 ? 'bg-green-500' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        {/* Step 1: Service Selection */}
        {step === 1 && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4">Kies een dienst</h2>
            
            <div className="space-y-3 mb-6">
              {DEMO_SERVICES.map(service => (
                <button
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  className={`w-full p-4 rounded-lg border-2 text-left transition ${
                    selectedService?.id === service.id 
                      ? 'border-purple-500 bg-purple-50' 
                      : 'border-gray-200 hover:border-purple-200'
                  }`}
                >
                  <div className="font-semibold">{service.name}</div>
                  <div className="text-sm text-gray-500">{service.description}</div>
                  <div className="text-sm text-gray-500 mt-1">⏱️ {service.duration} min</div>
                </button>
              ))}
            </div>

            {selectedService && (
              <>
                <h3 className="font-semibold mb-3">Hoe groot is je hond?</h3>
                <div className="space-y-2 mb-6">
                  {DOG_SIZES.map(size => (
                    <button
                      key={size.id}
                      onClick={() => setDogSize(size.id)}
                      className={`w-full p-3 rounded-lg border-2 text-left transition flex justify-between items-center ${
                        dogSize === size.id 
                          ? 'border-purple-500 bg-purple-50' 
                          : 'border-gray-200 hover:border-purple-200'
                      }`}
                    >
                      <div>
                        <div className="font-medium">{size.label}</div>
                        <div className="text-sm text-gray-500">{size.description}</div>
                      </div>
                      <div className="text-purple-600 font-bold">
                        €{size.id === 'small' ? selectedService.priceSmall : 
                           size.id === 'medium' ? selectedService.priceMedium : 
                           selectedService.priceLarge}
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}

            <button
              onClick={() => setStep(2)}
              disabled={!selectedService || !dogSize}
              className="w-full py-3 bg-purple-600 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-700 transition"
            >
              Verder
            </button>
          </div>
        )}

        {/* Step 2: Date & Time */}
        {step === 2 && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4">Kies datum & tijd</h2>
            
            <h3 className="font-semibold mb-3">Datum</h3>
            <div className="grid grid-cols-4 gap-2 mb-6">
              {availableDates.slice(0, 8).map(date => {
                const dateStr = date.toISOString().split('T')[0];
                const dayName = date.toLocaleDateString('nl-NL', { weekday: 'short' });
                const dayNum = date.getDate();
                return (
                  <button
                    key={dateStr}
                    onClick={() => setSelectedDate(dateStr)}
                    className={`p-3 rounded-lg border-2 text-center transition ${
                      selectedDate === dateStr 
                        ? 'border-purple-500 bg-purple-50' 
                        : 'border-gray-200 hover:border-purple-200'
                    }`}
                  >
                    <div className="text-xs text-gray-500 uppercase">{dayName}</div>
                    <div className="font-bold text-lg">{dayNum}</div>
                  </button>
                );
              })}
            </div>

            {selectedDate && (
              <>
                <h3 className="font-semibold mb-3">Tijd</h3>
                <div className="grid grid-cols-4 gap-2 mb-6">
                  {timeSlots.map(slot => (
                    <button
                      key={slot.time}
                      onClick={() => slot.available && setSelectedTime(slot.time)}
                      disabled={!slot.available}
                      className={`p-3 rounded-lg border-2 text-center transition ${
                        selectedTime === slot.time 
                          ? 'border-purple-500 bg-purple-50' 
                          : slot.available 
                            ? 'border-gray-200 hover:border-purple-200'
                            : 'border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed'
                      }`}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
              </>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-3 border-2 border-gray-200 rounded-lg font-semibold hover:bg-gray-50 transition"
              >
                Terug
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!selectedDate || !selectedTime}
                className="flex-1 py-3 bg-purple-600 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-700 transition"
              >
                Verder
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Pet Info */}
        {step === 3 && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4">Over je hond</h2>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Naam van je hond</label>
                <input
                  type="text"
                  value={petInfo.name}
                  onChange={e => setPetInfo({ ...petInfo, name: e.target.value })}
                  placeholder="bijv. Max"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ras (optioneel)</label>
                <input
                  type="text"
                  value={petInfo.breed}
                  onChange={e => setPetInfo({ ...petInfo, breed: e.target.value })}
                  placeholder="bijv. Golden Retriever"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Bijzonderheden (optioneel)</label>
                <textarea
                  value={petInfo.notes}
                  onChange={e => setPetInfo({ ...petInfo, notes: e.target.value })}
                  placeholder="bijv. Is bang voor de föhn, heeft gevoelige oren"
                  rows={3}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            <h3 className="font-semibold mb-3">Jouw gegevens</h3>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Naam</label>
                <input
                  type="text"
                  value={ownerInfo.name}
                  onChange={e => setOwnerInfo({ ...ownerInfo, name: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={ownerInfo.email}
                  onChange={e => setOwnerInfo({ ...ownerInfo, email: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Telefoon</label>
                <input
                  type="tel"
                  value={ownerInfo.phone}
                  onChange={e => setOwnerInfo({ ...ownerInfo, phone: e.target.value })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 py-3 border-2 border-gray-200 rounded-lg font-semibold hover:bg-gray-50 transition"
              >
                Terug
              </button>
              <button
                onClick={() => setStep(4)}
                disabled={!petInfo.name || !ownerInfo.name || !ownerInfo.email || !ownerInfo.phone}
                className="flex-1 py-3 bg-purple-600 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-700 transition"
              >
                Verder
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Confirm */}
        {step === 4 && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold mb-4">Bevestig je boeking</h2>
            
            <div className="bg-gray-50 rounded-lg p-4 mb-6 space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Dienst</span>
                <span className="font-semibold">{selectedService?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Datum</span>
                <span className="font-semibold">
                  {new Date(selectedDate).toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long' })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tijd</span>
                <span className="font-semibold">{selectedTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Hond</span>
                <span className="font-semibold">{petInfo.name} ({DOG_SIZES.find(s => s.id === dogSize)?.label})</span>
              </div>
              <hr />
              <div className="flex justify-between text-lg">
                <span className="font-semibold">Totaal</span>
                <span className="font-bold text-purple-600">€{getPrice()}</span>
              </div>
            </div>

            <p className="text-sm text-gray-500 mb-6">
              Je ontvangt een bevestigingsmail en een herinnering 24 uur voor je afspraak.
            </p>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(3)}
                className="flex-1 py-3 border-2 border-gray-200 rounded-lg font-semibold hover:bg-gray-50 transition"
              >
                Terug
              </button>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-1 py-3 bg-purple-600 text-white rounded-lg font-semibold disabled:opacity-50 hover:bg-purple-700 transition"
              >
                {isSubmitting ? 'Boeken...' : 'Boek Afspraak'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
