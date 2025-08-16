import React, { useState } from 'react';
import { Search, MapPin, Clock, Users, CreditCard, CheckCircle, Bus, Calendar } from 'lucide-react';
import './App.css';
import './index.css';

const SAMPLE_BUSES = [
  {
    id: 'bus-1',
    operator: 'Express Travels',
    route: 'Mumbai → Pune',
    departure: '08:00 AM',
    arrival: '11:30 AM',
    duration: '3h 30m',
    price: 450,
    availableSeats: 28,
    amenities: ['AC', 'WiFi', 'Charging Point', 'Water Bottle'],
    rating: 4.5
  },
  {
    id: 'bus-2',
    operator: 'Royal Express',
    route: 'Mumbai → Pune',
    departure: '02:00 PM',
    arrival: '05:45 PM',
    duration: '3h 45m',
    price: 520,
    availableSeats: 15,
    amenities: ['AC', 'WiFi', 'Snacks', 'Blanket'],
    rating: 4.8
  },
  {
    id: 'bus-3',
    operator: 'Speed Line',
    route: 'Mumbai → Pune',
    departure: '06:30 PM',
    arrival: '10:00 PM',
    duration: '3h 30m',
    price: 380,
    availableSeats: 32,
    amenities: ['AC', 'Charging Point'],
    rating: 4.2
  }
];

function App() {
  const [currentStep, setCurrentStep] = useState('search');
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: 1
  });
  const [bookingData, setBookingData] = useState({
    bus: null,
    selectedSeats: [],
    passengers: [],
    totalAmount: 0
  });
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardHolder: ''
  });

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchData.from && searchData.to && searchData.date) {
      setCurrentStep('buses');
    }
  };

  const selectBus = (bus) => {
    setBookingData(prev => ({ ...prev, bus }));
    setCurrentStep('seats');
  };

  const toggleSeat = (seatNumber) => {
    setBookingData(prev => {
      const isSelected = prev.selectedSeats.includes(seatNumber);
      const newSelectedSeats = isSelected
        ? prev.selectedSeats.filter(seat => seat !== seatNumber)
        : [...prev.selectedSeats, seatNumber];

      const totalAmount = newSelectedSeats.length * (prev.bus?.price || 0);

      return {
        ...prev,
        selectedSeats: newSelectedSeats,
        totalAmount
      };
    });
  };

  const proceedToDetails = () => {
    if (bookingData.selectedSeats.length > 0) {
      const emptyPassengers = Array.from({ length: bookingData.selectedSeats.length }, () => ({
        name: '',
        age: '',
        gender: '',
        phone: '',
        email: ''
      }));
      setBookingData(prev => ({ ...prev, passengers: emptyPassengers }));
      setCurrentStep('details');
    }
  };

  const updatePassenger = (index, field, value) => {
    setBookingData(prev => ({
      ...prev,
      passengers: prev.passengers.map((passenger, i) =>
        i === index ? { ...passenger, [field]: value } : passenger
      )
    }));
  };

  const proceedToPayment = () => {
    const allPassengersFilled = bookingData.passengers.every(passenger =>
      passenger.name && passenger.age && passenger.gender && passenger.phone && passenger.email
    );

    if (allPassengersFilled) {
      setCurrentStep('payment');
    } else {
      alert('Please fill all passenger details');
    }
  };

  const processPayment = (e) => {
    e.preventDefault();
    if (paymentData.cardNumber && paymentData.expiryDate && paymentData.cvv && paymentData.cardHolder) {
      // Simulate payment processing
      setTimeout(() => {
        setCurrentStep('confirmation');
      }, 2000);
    }
  };

  const resetBooking = () => {
    setCurrentStep('search');
    setBookingData({
      bus: null,
      selectedSeats: [],
      passengers: [],
      totalAmount: 0
    });
    setPaymentData({
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardHolder: ''
    });
  };

  const renderStepIndicator = () => {
    const steps = ['search', 'buses', 'seats', 'details', 'payment', 'confirmation'];
    const stepLabels = ['Search', 'Select Bus', 'Choose Seats', 'Passenger Details', 'Payment', 'Confirmation'];
    const currentStepIndex = steps.indexOf(currentStep);

    return (
      <div className="step-indicator">
        {steps.map((step, index) => (
          <div key={step} className={`step ${index <= currentStepIndex ? 'active' : ''}`}>
            <div className="step-number">{index + 1}</div>
            <div className="step-label">{stepLabels[index]}</div>
          </div>
        ))}
      </div>
    );
  };

  const renderSearch = () => (
    <div className="search-section">
      <div className="search-header">
        <Bus className="search-icon" size={48} />
        <h1>Book Your Bus Journey</h1>
        <p>Travel comfortable, arrive refreshed</p>
      </div>

      <form className="search-form" onSubmit={handleSearch}>
        <div className="form-group">
          <label>
            <MapPin size={20} />
            From
          </label>
          <input
            type="text"
            value={searchData.from}
            onChange={(e) => setSearchData(prev => ({ ...prev, from: e.target.value }))}
            placeholder="Departure city"
            required
          />
        </div>

        <div className="form-group">
          <label>
            <MapPin size={20} />
            To
          </label>
          <input
            type="text"
            value={searchData.to}
            onChange={(e) => setSearchData(prev => ({ ...prev, to: e.target.value }))}
            placeholder="Destination city"
            required
          />
        </div>

        <div className="form-group">
          <label>
            <Calendar size={20} />
            Date
          </label>
          <input
            type="date"
            value={searchData.date}
            onChange={(e) => setSearchData(prev => ({ ...prev, date: e.target.value }))}
            min={new Date().toISOString().split('T')[0]}
            required
          />
        </div>

        <div className="form-group">
          <label>
            <Users size={20} />
            Passengers
          </label>
          <select
            value={searchData.passengers}
            onChange={(e) => setSearchData(prev => ({ ...prev, passengers: parseInt(e.target.value) }))}
          >
            {[1, 2, 3, 4, 5, 6].map(num => (
              <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="search-btn">
          <Search size={20} />
          Search Buses
        </button>
      </form>
    </div>
  );

  const renderBuses = () => (
    <div className="buses-section">
      <div className="section-header">
        <h2>Available Buses</h2>
        <p>{searchData.from} → {searchData.to} • {new Date(searchData.date).toLocaleDateString()}</p>
      </div>

      <div className="buses-list">
        {SAMPLE_BUSES.map(bus => (
          <div key={bus.id} className="bus-card">
            <div className="bus-info">
              <div className="bus-header">
                <h3>{bus.operator}</h3>
                <div className="rating">
                  ⭐ {bus.rating}
                </div>
              </div>

              <div className="bus-route">
                <div className="time-info">
                  <div className="departure">
                    <Clock size={16} />
                    <span>{bus.departure}</span>
                  </div>
                  <div className="duration">{bus.duration}</div>
                  <div className="arrival">
                    <Clock size={16} />
                    <span>{bus.arrival}</span>
                  </div>
                </div>
              </div>

              <div className="amenities">
                {bus.amenities.map(amenity => (
                  <span key={amenity} className="amenity">{amenity}</span>
                ))}
              </div>

              <div className="availability">
                <Users size={16} />
                <span>{bus.availableSeats} seats available</span>
              </div>
            </div>

            <div className="bus-actions">
              <div className="price">
                <span className="currency">₹</span>
                <span className="amount">{bus.price}</span>
                <span className="per">per seat</span>
              </div>
              <button className="select-btn" onClick={() => selectBus(bus)}>
                Select Bus
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSeats = () => {
    if (!bookingData.bus) return null;

    const seatLayout = Array.from({ length: 40 }, (_, index) => index + 1);
    const occupiedSeats = [3, 7, 12, 18, 23, 29, 35];

    return (
      <div className="seats-section">
        <div className="section-header">
          <h2>Choose Your Seats</h2>
          <p>{bookingData.bus.operator} • {bookingData.bus.route}</p>
        </div>

        <div className="seat-info">
          <div className="seat-legend">
            <div className="legend-item">
              <div className="seat available"></div>
              <span>Available</span>
            </div>
            <div className="legend-item">
              <div className="seat selected"></div>
              <span>Selected</span>
            </div>
            <div className="legend-item">
              <div className="seat occupied"></div>
              <span>Occupied</span>
            </div>
          </div>
        </div>

        <div className="bus-layout">
          <div className="driver-section">
            <div className="driver-seat"></div>
            <span>Driver</span>
          </div>

          <div className="seats-grid">
            {seatLayout.map(seatNumber => {
              const isOccupied = occupiedSeats.includes(seatNumber);
              const isSelected = bookingData.selectedSeats.includes(seatNumber);

              return (
                <button
                  key={seatNumber}
                  className={`seat ${isOccupied ? 'occupied' : ''} ${isSelected ? 'selected' : 'available'}`}
                  onClick={() => !isOccupied && toggleSeat(seatNumber)}
                  disabled={isOccupied}
                >
                  {seatNumber}
                </button>
              );
            })}
          </div>
        </div>

        {bookingData.selectedSeats.length > 0 && (
          <div className="booking-summary">
            <div className="selected-info">
              <h3>Selected Seats: {bookingData.selectedSeats.join(', ')}</h3>
              <p>Total Amount: ₹{bookingData.totalAmount}</p>
            </div>
            <button className="proceed-btn" onClick={proceedToDetails}>
              Proceed to Details
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderDetails = () => (
    <div className="details-section">
      <div className="section-header">
        <h2>Passenger Details</h2>
        <p>Please provide information for all passengers</p>
      </div>

      <div className="passengers-forms">
        {bookingData.passengers.map((passenger, index) => (
          <div key={index} className="passenger-form">
            <h3>Passenger {index + 1} - Seat {bookingData.selectedSeats[index]}</h3>

            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={passenger.name}
                  onChange={(e) => updatePassenger(index, 'name', e.target.value)}
                  placeholder="Enter full name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Age</label>
                <input
                  type="number"
                  value={passenger.age}
                  onChange={(e) => updatePassenger(index, 'age', e.target.value)}
                  placeholder="Age"
                  min="1"
                  max="100"
                  required
                />
              </div>

              <div className="form-group">
                <label>Gender</label>
                <select
                  value={passenger.gender}
                  onChange={(e) => updatePassenger(index, 'gender', e.target.value)}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={passenger.phone}
                  onChange={(e) => updatePassenger(index, 'phone', e.target.value)}
                  placeholder="Enter phone number"
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={passenger.email}
                  onChange={(e) => updatePassenger(index, 'email', e.target.value)}
                  placeholder="Enter email address"
                  required
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="details-summary">
        <div className="booking-info">
          <h3>Booking Summary</h3>
          <p>Bus: {bookingData.bus?.operator}</p>
          <p>Route: {bookingData.bus?.route}</p>
          <p>Seats: {bookingData.selectedSeats.join(', ')}</p>
          <p>Total: ₹{bookingData.totalAmount}</p>
        </div>
        <button className="proceed-btn" onClick={proceedToPayment}>
          Proceed to Payment
        </button>
      </div>
    </div>
  );

  const renderPayment = () => (
    <div className="payment-section">
      <div className="section-header">
        <h2>Payment Details</h2>
        <p>Secure payment gateway</p>
      </div>

      <div className="payment-container">
        <div className="payment-form">
          <form onSubmit={processPayment}>
            <div className="form-group">
              <label>
                <CreditCard size={20} />
                Card Number
              </label>
              <input
                type="text"
                value={paymentData.cardNumber}
                onChange={(e) => setPaymentData(prev => ({ ...prev, cardNumber: e.target.value }))}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Expiry Date</label>
                <input
                  type="text"
                  value={paymentData.expiryDate}
                  onChange={(e) => setPaymentData(prev => ({ ...prev, expiryDate: e.target.value }))}
                  placeholder="MM/YY"
                  maxLength="5"
                  required
                />
              </div>

              <div className="form-group">
                <label>CVV</label>
                <input
                  type="text"
                  value={paymentData.cvv}
                  onChange={(e) => setPaymentData(prev => ({ ...prev, cvv: e.target.value }))}
                  placeholder="123"
                  maxLength="4"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Card Holder Name</label>
              <input
                type="text"
                value={paymentData.cardHolder}
                onChange={(e) => setPaymentData(prev => ({ ...prev, cardHolder: e.target.value }))}
                placeholder="Enter cardholder name"
                required
              />
            </div>

            <button type="submit" className="pay-btn">
              Pay ₹{bookingData.totalAmount}
            </button>
          </form>
        </div>

        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="summary-item">
            <span>Bus Operator:</span>
            <span>{bookingData.bus?.operator}</span>
          </div>
          <div className="summary-item">
            <span>Route:</span>
            <span>{bookingData.bus?.route}</span>
          </div>
          <div className="summary-item">
            <span>Date:</span>
            <span>{new Date(searchData.date).toLocaleDateString()}</span>
          </div>
          <div className="summary-item">
            <span>Seats:</span>
            <span>{bookingData.selectedSeats.join(', ')}</span>
          </div>
          <div className="summary-item">
            <span>Passengers:</span>
            <span>{bookingData.selectedSeats.length}</span>
          </div>
          <hr />
          <div className="summary-total">
            <span>Total Amount:</span>
            <span>₹{bookingData.totalAmount}</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderConfirmation = () => (
    <div className="confirmation-section">
      <div className="confirmation-card">
        <div className="success-icon">
          <CheckCircle size={64} />
        </div>
        
        <h2>Booking Confirmed!</h2>
        <p>Your bus ticket has been booked successfully</p>
        
        <div className="booking-details">
          <div className="ticket-info">
            <h3>Booking ID: #BK{Math.random().toString(36).substr(2, 9).toUpperCase()}</h3>
            
            <div className="detail-row">
              <span>Bus Operator:</span>
              <span>{bookingData.bus?.operator}</span>
            </div>
            
            <div className="detail-row">
              <span>Route:</span>
              <span>{bookingData.bus?.route}</span>
            </div>
            
            <div className="detail-row">
              <span>Date & Time:</span>
              <span>{new Date(searchData.date).toLocaleDateString()} • {bookingData.bus?.departure}</span>
            </div>
            
            <div className="detail-row">
              <span>Seats:</span>
              <span>{bookingData.selectedSeats.join(', ')}</span>
            </div>
            
            <div className="detail-row">
              <span>Passengers:</span>
              <span>{bookingData.passengers.map(p => p.name).join(', ')}</span>
            </div>
            
            <div className="detail-row total">
              <span>Total Paid:</span>
              <span>₹{bookingData.totalAmount}</span>
            </div>
          </div>
        </div>
        
        <div className="confirmation-actions">
          <button className="download-btn">Download Ticket</button>
          <button className="new-booking-btn" onClick={resetBooking}>
            Book Another Trip
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="app">
      {currentStep !== 'search' && renderStepIndicator()}

      <main className="main-content">
        {currentStep === 'search' && renderSearch()}
        {currentStep === 'buses' && renderBuses()}
        {currentStep === 'seats' && renderSeats()}
        {currentStep === 'details' && renderDetails()}
        {currentStep === 'payment' && renderPayment()}
        {currentStep === 'confirmation' && renderConfirmation()}
      </main>
    </div>
  );
}

export default App;