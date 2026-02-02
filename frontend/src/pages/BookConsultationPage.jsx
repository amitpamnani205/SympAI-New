import { useEffect, useState } from "react";
import "./BookConsultationPage.css";
import api from "../lib/api";

export function BookConsultationPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const res = await api.get("/doctors");
        setDoctors(res.data);
      } catch (error) {
        console.error("Failed to fetch doctors", error);
      } finally {
        setLoading(false);
      }
    }
    fetchDoctors();
  }, []);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const [activeDateIndex, setActiveDateIndex] = useState(0);
  const [activeTimeIndex, setActiveTimeIndex] = useState(1); // 10:30 AM default
  const [selectedTrial, setSelectedTrial] = useState('free'); // 'free' or 'paid'

  const dates = [
    { month: "JAN", day: "30" },
    { month: "JAN", day: "31" },
    { month: "FEB", day: "01" },
    { month: "FEB", day: "02" },
    { month: "FEB", day: "03" },
  ];

  const times = [
    "09:00 AM", "10:30 AM", "12:00 PM", "02:30 PM", "04:00 PM", "06:30 PM"
  ];

  // Helper to parse price string to number for calculation (if needed), currently just string manipulation
  // assuming input "₹1,200", we might want different pricing for "Golden Trial"
  const getGoldenPrice = (basePrice) => {
    // For demo, we can just use the doctor's base price as the "Golden" price
    return basePrice;
  };

  const getTrialPrice = () => {
    if (selectedTrial === 'free') return "Free";
    return getGoldenPrice(selectedDoctor?.price || "₹199");
  };

  function openBooking(doctor) {
    setSelectedDoctor(doctor);
    setSelectedTrial('free'); // Reset to free on open
    setModalOpen(true);
    document.body.style.overflow = 'hidden';
  }

  function closeBooking() {
    setModalOpen(false);
    document.body.style.overflow = 'auto';
  }

  async function confirmBooking() {
    if (!selectedDoctor) return;

    try {
      // Create appointment via API
      // Date and Time are currently hardcoded/selected from UI state.
      // Need to format them properly for backend if needed.
      // Current "dates" array has objects, need a real date string.
      // For demo, we'll construct a dummy date based on selection or just use current year.
      const currentYear = new Date().getFullYear();
      const selectedDateObj = dates[activeDateIndex];
      const dateStr = `${currentYear}-${monthsMap[selectedDateObj.month]}-${selectedDateObj.day}`;

      const payload = {
        doctorId: selectedDoctor._id,
        date: dateStr, // e.g. "2026-02-02"
        time: times[activeTimeIndex],
        type: selectedTrial
      };

      await api.post("/appointments", payload);

      const priceText = getTrialPrice();
      const trialName = selectedTrial === 'free' ? "Free Trial" : "Golden Trial";

      closeBooking();
      setToastMsg(`${trialName} booked with ${selectedDoctor.name}! (${priceText})`);
      setToastVisible(true);
      setTimeout(() => {
        setToastVisible(false);
      }, 3000);
    } catch (error) {
      console.error("Booking failed", error);
      alert("Failed to book appointment: " + (error.response?.data?.message || "Unknown error"));
    }
  }

  const monthsMap = { "JAN": "01", "FEB": "02", "MAR": "03", "APR": "04", "MAY": "05", "JUN": "06", "JUL": "07", "AUG": "08", "SEP": "09", "OCT": "10", "NOV": "11", "DEC": "12" };

  return (
    <>
      <section className="hero">
        <h1>Find your perfect specialist.</h1>
        <p>Secure, encrypted, and professional medical consultations at your fingertips.</p>
        <div className="search-wrapper">
          <div className="search-box">
            <i className="fa-solid fa-magnifying-glass"></i>
            <input type="text" placeholder="Search by name, specialty, or clinic..." />
          </div>
          <button className="search-btn">Find Doctor</button>
        </div>
      </section>

      <main className="main-content">
        {loading ? <p style={{ textAlign: "center", padding: "2rem" }}>Loading doctors...</p> : (
          <div className="doctor-grid">
            {doctors.map((doctor, index) => (
              <article className="card" key={doctor._id || index}>
                {doctor.isOnline && <span className="badge-online">Online</span>}
                <div className="card-header">
                  <img src={doctor.image} className="dr-img" alt={doctor.name} />
                  <div className="dr-info">
                    <h3>{doctor.name}</h3>
                    <span className="specialization">{doctor.specialty}</span>
                    <div className="rating-box">
                      <i className="fa-solid fa-star"></i> {doctor.rating} <span>({doctor.reviews})</span>
                    </div>
                  </div>
                </div>
                <div className="card-body">
                  <div className="stat"><i className="fa-solid fa-award"></i> {doctor.experience}</div>
                  <div className="stat"><i className="fa-solid fa-earth-americas"></i> {doctor.languages}</div>
                  <div className="stat"><i className="fa-solid fa-video"></i> {doctor.mode}</div>
                  <div className="stat"><i className="fa-solid fa-clock"></i> {doctor.responseTime}</div>
                </div>
                <div className="card-footer">
                  <div className="price-tag">{doctor.price}</div>
                  <button className="btn-action" onClick={() => openBooking(doctor)}>
                    Book Now <i className="fa-solid fa-arrow-right"></i>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {modalOpen && selectedDoctor && (
        <div className="modal-overlay" onClick={(e) => { if (e.target.className === 'modal-overlay') closeBooking() }}>
          <div className="booking-modal">
            <i className="fa-solid fa-xmark close-modal" onClick={closeBooking}></i>
            <h2 className="modal-title" style={{ marginBottom: '4px' }}>Select Date and Time</h2>
            <p style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '24px' }}>
              Book a trial session with <img src={selectedDoctor.image} style={{ width: '24px', height: '24px', borderRadius: '50%', verticalAlign: 'middle', margin: '0 4px' }} alt="" /> <strong>{selectedDoctor.name}</strong>
            </p>

            <span className="trial-label">Choose Your Trial Type</span>
            <div className="trial-selection-container">
              {/* Free Trial Card */}
              <div
                className={`trial-card ${selectedTrial === 'free' ? 'active' : ''}`}
                onClick={() => setSelectedTrial('free')}
              >
                <div className="trial-header-row">
                  <span className="trial-title" style={{ color: '#1A1C1E' }}>
                    <i className="fa-regular fa-clock" style={{ color: '#3B82F6' }}></i> Free Trial
                  </span>
                  <span className="trial-price free-text">Free</span>
                </div>
                <ul className="trial-features">
                  <li className="trial-feature-item"><i className="fa-solid fa-circle-check"></i> Basic mentorship session</li>
                  <li className="trial-feature-item"><i className="fa-solid fa-circle-check"></i> 30 minutes session duration</li>
                </ul>
              </div>

              {/* Golden Trial Card */}
              <div
                className={`trial-card golden ${selectedTrial === 'paid' ? 'active' : ''}`}
                onClick={() => setSelectedTrial('paid')}
              >
                <div className="trial-header-row">
                  <span className="trial-title" style={{ color: '#1A1C1E' }}>
                    <i className="fa-solid fa-crown" style={{ color: '#F59E0B' }}></i> Golden Trial
                  </span>
                  <span className="trial-price golden-text">{getGoldenPrice(selectedDoctor.price)}</span>
                </div>
                <ul className="trial-features">
                  <li className="trial-feature-item"><i className="fa-solid fa-circle-check"></i> 100% show up by mentor</li>
                  <li className="trial-feature-item"><i className="fa-solid fa-circle-check"></i> Priority Slot within 24hrs</li>
                  <li className="trial-feature-item"><i className="fa-solid fa-circle-check"></i> Personalised mentorship plan...</li>
                </ul>
              </div>
            </div>

            <label className="section-label" style={{ display: 'block', marginBottom: '8px', fontSize: '1.1rem', fontWeight: '700', color: '#1A1C1E' }}>Select Date</label>
            <div className="date-container">
              {dates.map((d, i) => (
                <div
                  key={i}
                  className={`date-box ${activeDateIndex === i ? 'active' : ''}`}
                  onClick={() => setActiveDateIndex(i)}
                >
                  <span>{d.month}</span><span>{d.day}</span>
                </div>
              ))}
            </div>

            {/* Added styling for time slots similar to date selection if needed, keeping grid for now */}
            <div className="time-grid">
              {times.map((t, i) => (
                <div
                  key={i}
                  className={`time-box ${activeTimeIndex === i ? 'active' : ''}`}
                  onClick={() => setActiveTimeIndex(i)}
                >
                  {t}
                </div>
              ))}
            </div>

            <div className="payable-row" style={{ alignItems: 'center', marginTop: '10px' }}>
              <div>
                <i className="fa-regular fa-calendar" style={{ marginRight: '8px', color: '#64748B' }}></i>
                <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>02 Feb 2026</span>
                <i className="fa-regular fa-clock" style={{ marginLeft: '16px', marginRight: '8px', color: '#64748B' }}></i>
                <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>07:00 PM to 07:30 PM</span>
              </div>
              {/* Price is shown in the card selection now, but we can keep total if needed or hidden */}
              {/* <span className="payable-val" id="modalPrice">{getTrialPrice()}</span> */}
            </div>

            <button className="confirm-btn" onClick={confirmBooking} style={{ background: '#3B82F6', marginTop: '25px' }}>
              Continue <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      )}

      <div className={`toast ${toastVisible ? 'show' : ''}`} id="toast">
        <i className="fa-solid fa-circle-check"></i>
        <span id="toast-msg">{toastMsg}</span>
      </div>
    </>
  );
}



