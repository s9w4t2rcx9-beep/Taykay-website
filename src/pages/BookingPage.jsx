import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MapPin, Clock, Calendar, Check, ChevronLeft, ChevronRight,
  Lock, Sparkles, Loader2, Copy, ArrowRight,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { durations, addOnServices, OUTCALL_FEE } from '../data/durations';
import { TIME_SLOTS } from '../lib/constants';
import { notifyBooking } from '../lib/api';
import AuthModal from '../components/auth/AuthModal';

/* ------------------------------------------------------------------ */
/*  Helpers                                                           */
/* ------------------------------------------------------------------ */

function generateReference() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let ref = 'TK';
  for (let i = 0; i < 7; i++) ref += chars[Math.floor(Math.random() * chars.length)];
  return ref;
}

function getNext14Days() {
  const days = [];
  const today = new Date();
  for (let i = 1; i <= 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push(d);
  }
  return days;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/* ------------------------------------------------------------------ */
/*  Step Indicator                                                    */
/* ------------------------------------------------------------------ */

function StepIndicator({ current }) {
  const steps = [
    { num: 1, label: 'Location' },
    { num: 2, label: 'Duration' },
    { num: 3, label: 'Date & Time' },
  ];
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {steps.map((s, idx) => (
        <React.Fragment key={s.num}>
          {/* Circle */}
          <div className="flex flex-col items-center gap-1">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold font-sans transition-all duration-300 ${
                current >= s.num
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/30'
                  : 'bg-white/60 border-2 border-pink-200 text-pink-300'
              }`}
            >
              {current > s.num ? <Check className="w-5 h-5" /> : s.num}
            </div>
            <span
              className={`text-xs font-sans tracking-wide ${
                current >= s.num ? 'text-pink-600 font-medium' : 'text-gray-400'
              }`}
            >
              {s.label}
            </span>
          </div>
          {/* Connecting line */}
          {idx < steps.length - 1 && (
            <div
              className={`w-16 sm:w-24 h-0.5 mx-2 mb-5 transition-all duration-500 ${
                current > s.num
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600'
                  : 'bg-pink-200/50'
              }`}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

/* ================================================================== */
/*  BOOKING PAGE                                                      */
/* ================================================================== */

export default function BookingPage() {
  const { user, isLoggedIn, isSubscriber, addPoints, updateSpent } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  /* Auth modal */
  const [showAuth, setShowAuth] = useState(false);

  /* Wizard state */
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedLocation, setSelectedLocation] = useState(null);   // 'incall' | 'outcall'
  const [selectedDuration, setSelectedDuration] = useState(null);   // duration object
  const [selectedDate, setSelectedDate] = useState(null);           // Date
  const [selectedTime, setSelectedTime] = useState(null);           // string
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingReference, setBookingReference] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  /* Derived data */
  const availableDates = useMemo(() => getNext14Days(), []);

  /* Price calculation */
  const durationPrice = selectedDuration ? selectedDuration.price : 0;
  const travelFee = selectedLocation === 'outcall' ? OUTCALL_FEE : 0;
  const subtotal = durationPrice + travelFee;
  const discount = isSubscriber ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;
  const totalCents = total * 100;

  /* ---------------------------------------------------------------- */
  /*  Submit booking                                                  */
  /* ---------------------------------------------------------------- */

  const handleConfirmBooking = async () => {
    if (!selectedLocation || !selectedDuration || !selectedDate || !selectedTime) {
      toast.error('Please complete all selections');
      return;
    }

    setIsSubmitting(true);

    try {
      const reference = generateReference();

      const bookingData = {
        reference,
        userId: user.id,
        userName: user.name,
        userEmail: user.email,
        userPhone: user.phone || '',
        location: selectedLocation,
        duration: selectedDuration.label,
        durationId: selectedDuration.id,
        date: selectedDate.toISOString(),
        dateFormatted: selectedDate.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        time: selectedTime,
        travelFee,
        durationPrice,
        discount,
        total,
        totalCents,
        isSubscriber,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      };

      // Save to localStorage
      const existing = JSON.parse(localStorage.getItem('tk_bookings') || '[]');
      existing.push(bookingData);
      localStorage.setItem('tk_bookings', JSON.stringify(existing));

      // Notify via API (fire-and-forget)
      notifyBooking(bookingData).catch(() => {});

      // Award points
      const pts = addPoints(Math.floor(total / 10), 'Booking ' + reference);

      // Update spend tracking
      updateSpent(totalCents);

      setBookingReference(reference);
      setBookingConfirmed(true);
      setBookingStep(4);

      toast.success(`Booking confirmed! +${pts} points earned`);
    } catch (err) {
      console.error('Booking error:', err);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ---------------------------------------------------------------- */
  /*  Copy reference                                                  */
  /* ---------------------------------------------------------------- */

  const copyReference = () => {
    navigator.clipboard.writeText(bookingReference).then(() => {
      toast.success('Reference copied!');
    });
  };

  /* ================================================================ */
  /*  RENDER — Auth Gate                                              */
  /* ================================================================ */

  if (!isLoggedIn) {
    return (
      <section className="min-h-screen pt-28 pb-20 px-4">
        {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}

        <div className="max-w-lg mx-auto text-center animate-slide-up">
          <div className="glass-card-strong rounded-3xl p-10 shadow-xl">
            <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-pink">
              <Lock className="w-10 h-10 text-white" />
            </div>

            <h1 className="font-display text-4xl tracking-wider gradient-text mb-3">
              SIGN IN TO BOOK
            </h1>
            <p className="font-sans text-gray-500 mb-8 leading-relaxed">
              Create an account or sign in to book your exclusive session with TayKay.
              New members receive <span className="text-pink-600 font-semibold">50 bonus points</span> on sign-up!
            </p>

            <button
              onClick={() => setShowAuth(true)}
              className="gradient-btn px-10 py-3.5 text-sm font-semibold tracking-widest"
            >
              SIGN IN / CREATE ACCOUNT
            </button>

            <Link
              to="/"
              className="block mt-6 font-sans text-sm text-pink-500 hover:text-pink-600 transition-colors"
            >
              &larr; Back to Home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  /* ================================================================ */
  /*  RENDER — Confirmation (Step 4)                                  */
  /* ================================================================ */

  if (bookingConfirmed) {
    return (
      <section className="min-h-screen pt-28 pb-20 px-4">
        <div className="max-w-xl mx-auto text-center animate-slide-up">
          {/* Success checkmark */}
          <div className="relative w-24 h-24 mx-auto mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full animate-pulse-pink" />
            <div className="absolute inset-1 bg-white rounded-full flex items-center justify-center">
              <Check className="w-12 h-12 text-pink-500" strokeWidth={3} />
            </div>
          </div>

          <h1 className="font-display text-5xl tracking-wider gradient-text mb-2">
            BOOKING CONFIRMED
          </h1>
          <p className="font-sans text-gray-500 mb-8">
            You'll receive a confirmation via email shortly.
          </p>

          {/* Reference */}
          <div className="glass-card-strong rounded-2xl p-6 mb-6 inline-block">
            <p className="font-sans text-xs text-gray-400 uppercase tracking-widest mb-1">
              Reference Number
            </p>
            <div className="flex items-center gap-3 justify-center">
              <span className="font-display text-3xl tracking-widest gradient-text">
                {bookingReference}
              </span>
              <button
                onClick={copyReference}
                className="w-9 h-9 rounded-full bg-pink-100 flex items-center justify-center hover:bg-pink-200 transition-colors"
              >
                <Copy className="w-4 h-4 text-pink-600" />
              </button>
            </div>
          </div>

          {/* Details */}
          <div className="glass-card rounded-2xl p-6 text-left space-y-4 mb-8">
            <div className="flex justify-between items-center font-sans text-sm">
              <span className="text-gray-500">Location</span>
              <span className="font-medium text-gray-800">
                {selectedLocation === 'incall' ? 'Incall (My Location)' : 'Outcall (Your Location)'}
              </span>
            </div>
            <div className="flex justify-between items-center font-sans text-sm">
              <span className="text-gray-500">Duration</span>
              <span className="font-medium text-gray-800">{selectedDuration?.label}</span>
            </div>
            <div className="flex justify-between items-center font-sans text-sm">
              <span className="text-gray-500">Date</span>
              <span className="font-medium text-gray-800">
                {selectedDate?.toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
            <div className="flex justify-between items-center font-sans text-sm">
              <span className="text-gray-500">Time</span>
              <span className="font-medium text-gray-800">{selectedTime}</span>
            </div>
            <hr className="border-pink-100" />
            <div className="flex justify-between items-center font-sans text-sm">
              <span className="text-gray-500">Session</span>
              <span className="font-medium text-gray-800">${durationPrice}</span>
            </div>
            {travelFee > 0 && (
              <div className="flex justify-between items-center font-sans text-sm">
                <span className="text-gray-500">Travel Fee</span>
                <span className="font-medium text-gray-800">+${travelFee}</span>
              </div>
            )}
            {discount > 0 && (
              <div className="flex justify-between items-center font-sans text-sm">
                <span className="text-gray-500">Subscriber Discount (10%)</span>
                <span className="font-medium text-green-600">-${discount}</span>
              </div>
            )}
            <hr className="border-pink-100" />
            <div className="flex justify-between items-center">
              <span className="font-sans font-semibold text-gray-700">Total</span>
              <span className="font-display text-2xl tracking-wider gradient-text">${total}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/profile" className="gradient-btn px-8 py-3 text-sm font-semibold tracking-widest">
              VIEW MY BOOKINGS
            </Link>
            <Link
              to="/"
              className="gradient-btn-outline px-8 py-3 text-sm font-semibold tracking-widest"
            >
              BACK TO HOME
            </Link>
          </div>
        </div>
      </section>
    );
  }

  /* ================================================================ */
  /*  RENDER — Wizard Steps 1-3                                       */
  /* ================================================================ */

  return (
    <section className="min-h-screen pt-28 pb-20 px-4">
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}

      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-8 animate-slide-up">
          <span className="font-display text-6xl tracking-widest text-pink-200/60">004</span>
          <h1 className="font-display text-5xl md:text-6xl tracking-wider gradient-text -mt-4">
            BOOK A SESSION
          </h1>
          <p className="font-sans text-gray-500 mt-2 max-w-md mx-auto">
            Choose your perfect experience in just a few steps
          </p>
        </div>

        {/* Step indicator */}
        <StepIndicator current={bookingStep} />

        {/* -------------------------------------------------------- */}
        {/*  STEP 1 — Location                                      */}
        {/* -------------------------------------------------------- */}
        {bookingStep === 1 && (
          <div className="animate-slide-up">
            <h2 className="font-display text-3xl tracking-wider text-center mb-8 gradient-text">
              WHERE WOULD YOU LIKE TO MEET?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {/* Incall */}
              <button
                onClick={() => {
                  setSelectedLocation('incall');
                  setBookingStep(2);
                }}
                className={`glass-card rounded-2xl p-8 text-center transition-all duration-300 hover-lift cursor-pointer group ${
                  selectedLocation === 'incall'
                    ? 'border-2 border-pink-500 scale-[1.02] shadow-lg shadow-pink-500/20'
                    : 'border-2 border-transparent hover:border-pink-300'
                }`}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-display text-2xl tracking-wider mb-1">INCALL</h3>
                <p className="font-sans text-sm text-gray-500 mb-3">My Location</p>
                <span className="inline-block px-4 py-1.5 rounded-full bg-green-100 text-green-700 font-sans text-xs font-semibold">
                  $0 travel fee
                </span>
              </button>

              {/* Outcall */}
              <button
                onClick={() => {
                  setSelectedLocation('outcall');
                  setBookingStep(2);
                }}
                className={`glass-card rounded-2xl p-8 text-center transition-all duration-300 hover-lift cursor-pointer group ${
                  selectedLocation === 'outcall'
                    ? 'border-2 border-pink-500 scale-[1.02] shadow-lg shadow-pink-500/20'
                    : 'border-2 border-transparent hover:border-pink-300'
                }`}
              >
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-display text-2xl tracking-wider mb-1">OUTCALL</h3>
                <p className="font-sans text-sm text-gray-500 mb-3">Your Location</p>
                <span className="inline-block px-4 py-1.5 rounded-full bg-pink-100 text-pink-700 font-sans text-xs font-semibold">
                  +${OUTCALL_FEE} travel fee
                </span>
              </button>
            </div>
          </div>
        )}

        {/* -------------------------------------------------------- */}
        {/*  STEP 2 — Duration                                      */}
        {/* -------------------------------------------------------- */}
        {bookingStep === 2 && (
          <div className="animate-slide-up">
            <button
              onClick={() => setBookingStep(1)}
              className="flex items-center gap-1 font-sans text-sm text-pink-500 hover:text-pink-600 transition-colors mb-6"
            >
              <ChevronLeft className="w-4 h-4" /> Back to Location
            </button>

            <h2 className="font-display text-3xl tracking-wider text-center mb-8 gradient-text">
              HOW LONG?
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {durations.map((dur) => (
                <button
                  key={dur.id}
                  onClick={() => {
                    setSelectedDuration(dur);
                    setBookingStep(3);
                  }}
                  className={`glass-card rounded-2xl p-6 text-center transition-all duration-300 hover-lift cursor-pointer group ${
                    selectedDuration?.id === dur.id
                      ? 'border-2 border-transparent bg-gradient-to-r from-pink-500/10 to-purple-500/10 shadow-lg ring-2 ring-pink-500'
                      : 'border-2 border-transparent hover:border-pink-300'
                  }`}
                >
                  <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">
                    {dur.emoji}
                  </span>
                  <h3 className="font-display text-xl tracking-wider mb-1">{dur.label.toUpperCase()}</h3>
                  <p className="font-display text-2xl tracking-wider gradient-text">${dur.price}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* -------------------------------------------------------- */}
        {/*  STEP 3 — Date & Time                                   */}
        {/* -------------------------------------------------------- */}
        {bookingStep === 3 && (
          <div className="animate-slide-up">
            <button
              onClick={() => setBookingStep(2)}
              className="flex items-center gap-1 font-sans text-sm text-pink-500 hover:text-pink-600 transition-colors mb-6"
            >
              <ChevronLeft className="w-4 h-4" /> Back to Duration
            </button>

            <h2 className="font-display text-3xl tracking-wider text-center mb-8 gradient-text">
              PICK YOUR DATE & TIME
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left: Date + Time grids */}
              <div className="lg:col-span-2 space-y-8">
                {/* Date grid */}
                <div>
                  <h3 className="font-display text-lg tracking-wider mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-pink-500" />
                    SELECT DATE
                  </h3>
                  <div className="grid grid-cols-3 md:grid-cols-7 gap-2">
                    {availableDates.map((date) => {
                      const isSelected =
                        selectedDate &&
                        date.toDateString() === selectedDate.toDateString();
                      return (
                        <button
                          key={date.toISOString()}
                          onClick={() => setSelectedDate(date)}
                          className={`rounded-xl p-3 text-center transition-all duration-200 font-sans ${
                            isSelected
                              ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/30'
                              : 'glass-card hover:border-pink-300 hover:scale-105'
                          }`}
                        >
                          <span className="block text-[10px] uppercase tracking-wider opacity-70">
                            {WEEKDAYS[date.getDay()]}
                          </span>
                          <span className="block text-lg font-bold mt-0.5">{date.getDate()}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time grid */}
                <div>
                  <h3 className="font-display text-lg tracking-wider mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-pink-500" />
                    SELECT TIME
                  </h3>
                  <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const isSelected = selectedTime === slot;
                      return (
                        <button
                          key={slot}
                          onClick={() => setSelectedTime(slot)}
                          className={`rounded-xl py-3 px-4 text-center transition-all duration-200 font-sans text-sm ${
                            isSelected
                              ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/30'
                              : 'glass-card hover:border-pink-300 hover:scale-105'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right: Summary panel */}
              <div className="lg:col-span-1">
                <div className="glass-card-strong rounded-2xl p-6 sticky top-28">
                  <h3 className="font-display text-xl tracking-wider mb-5 gradient-text">
                    BOOKING SUMMARY
                  </h3>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between font-sans text-sm">
                      <span className="text-gray-500">Location</span>
                      <span className="font-medium text-gray-800 capitalize">{selectedLocation}</span>
                    </div>
                    <div className="flex justify-between font-sans text-sm">
                      <span className="text-gray-500">Duration</span>
                      <span className="font-medium text-gray-800">{selectedDuration?.label}</span>
                    </div>
                    <div className="flex justify-between font-sans text-sm">
                      <span className="text-gray-500">Date</span>
                      <span className="font-medium text-gray-800">
                        {selectedDate
                          ? selectedDate.toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              weekday: 'short',
                            })
                          : '—'}
                      </span>
                    </div>
                    <div className="flex justify-between font-sans text-sm">
                      <span className="text-gray-500">Time</span>
                      <span className="font-medium text-gray-800">
                        {selectedTime || '—'}
                      </span>
                    </div>
                  </div>

                  <hr className="border-pink-100 mb-4" />

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between font-sans text-sm">
                      <span className="text-gray-500">Session</span>
                      <span className="text-gray-800">${durationPrice}</span>
                    </div>
                    {travelFee > 0 && (
                      <div className="flex justify-between font-sans text-sm">
                        <span className="text-gray-500">Travel Fee</span>
                        <span className="text-gray-800">+${travelFee}</span>
                      </div>
                    )}
                    {discount > 0 && (
                      <div className="flex justify-between font-sans text-sm">
                        <span className="text-pink-500 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> Diva Discount (10%)
                        </span>
                        <span className="text-green-600">-${discount}</span>
                      </div>
                    )}
                    <hr className="border-pink-100" />
                    <div className="flex justify-between items-center">
                      <span className="font-sans font-semibold text-gray-700">Total</span>
                      <span className="font-display text-3xl tracking-wider gradient-text">
                        ${total}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={handleConfirmBooking}
                    disabled={!selectedDate || !selectedTime || isSubmitting}
                    className={`w-full gradient-btn py-3.5 text-sm font-bold tracking-widest flex items-center justify-center gap-2 ${
                      (!selectedDate || !selectedTime || isSubmitting)
                        ? 'opacity-50 cursor-not-allowed'
                        : ''
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        CONFIRMING...
                      </>
                    ) : (
                      <>
                        CONFIRM BOOKING
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  {!selectedDate && !selectedTime && (
                    <p className="font-sans text-xs text-gray-400 text-center mt-3">
                      Select a date and time to continue
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
