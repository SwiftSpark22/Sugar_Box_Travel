import React, { useState } from 'react';
import { Gift } from 'lucide-react';

export default function TripSpark() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    recipient: '', relationship: '', occasion: '', destination: '', startDate: '', endDate: '',
    recipientAgeRange: '', recipientAccessibility: [], plannerAgeRange: '', plannerAccessibility: [],
    interests: [], transportation: '', additionalDetails: '', budget: ''
  });
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState(null);
  const [swappingActivity, setSwappingActivity] = useState(null);
  const [showAlternatives, setShowAlternatives] = useState(null);
  const [alternatives, setAlternatives] = useState({});
  const [savedItineraries, setSavedItineraries] = useState([]);
  const [showSavedTrips, setShowSavedTrips] = useState(false);
  const [showAllReveals, setShowAllReveals] = useState(false);
  const [showMapPopup, setShowMapPopup] = useState(null);

  // Load saved itineraries from localStorage on mount
  useState(() => {
    const saved = localStorage.getItem('tripSparkItineraries');
    if (saved) {
      try {
        setSavedItineraries(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading saved itineraries:', e);
      }
    }
  }, []);

  const saveItinerary = () => {
    console.log('Save button clicked!', itinerary);
    if (!itinerary) {
      alert('No itinerary to save');
      return;
    }
    
    const savedTrip = {
      id: Date.now(),
      savedDate: new Date().toISOString(),
      itinerary: itinerary,
      formData: data
    };
    
    const updated = [...savedItineraries, savedTrip];
    setSavedItineraries(updated);
    localStorage.setItem('tripSparkItineraries', JSON.stringify(updated));
    console.log('Saved to localStorage:', updated);
    
    alert('✅ Trip saved to "My Saved Trips"! Click the button in the header to view saved trips.');
  };

  const exportToHTML = () => {
    console.log('Export HTML clicked!');
    if (!itinerary) {
      alert('No itinerary to export');
      return;
    }
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${itinerary.title}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
      background: linear-gradient(to bottom, #e9d5ff 0%, #ddd6fe 100%);
      padding: 20px;
      min-height: 100vh;
    }
    .container { 
      max-width: 900px; 
      margin: 0 auto; 
      background: white; 
      border-radius: 16px; 
      padding: 30px; 
      box-shadow: 0 8px 32px rgba(0,0,0,0.15); 
    }
    h1 { color: #5BA4CF; font-size: 26px; margin-bottom: 15px; }
    .overview { color: #666; margin-bottom: 25px; line-height: 1.6; }
    
    .reveal-section {
      background: linear-gradient(135deg, #faf5ff 0%, #d4ebf2 100%);
      border: 2px solid #a8d8ea;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 25px;
    }
    .reveal-section h2 { color: #5BA4CF; font-size: 20px; margin-bottom: 15px; }
    .reveal-idea {
      background: white;
      border-radius: 10px;
      padding: 15px;
      margin-bottom: 12px;
    }
    .reveal-idea h3 { color: #5BA4CF; font-size: 16px; margin-bottom: 8px; }
    .reveal-idea p { color: #666; font-size: 14px; margin-bottom: 8px; line-height: 1.5; }
    .reveal-idea ul { margin-left: 20px; margin-top: 8px; }
    .reveal-idea li { color: #666; font-size: 12px; margin-bottom: 3px; }
    
    .day { 
      background: #f8f9ff; 
      border-radius: 12px; 
      padding: 20px; 
      margin-bottom: 20px; 
      border: 1px solid #e8ecff; 
    }
    .day h3 { color: #5BA4CF; font-size: 18px; margin-bottom: 15px; }
    
    .daily-surprise {
      background: linear-gradient(135deg, #faf5ff 0%, #d4ebf2 100%);
      border: 1px solid #a8d8ea;
      border-radius: 8px;
      padding: 12px;
      margin-bottom: 15px;
    }
    .daily-surprise h4 { color: #5BA4CF; font-size: 14px; margin-bottom: 5px; }
    .daily-surprise p { color: #2c5f7d; font-size: 12px; }
    
    .activity { 
      background: white; 
      border-radius: 8px; 
      padding: 12px; 
      margin-bottom: 15px; 
    }
    .activity-time { color: #5BA4CF; font-weight: 600; font-size: 14px; display: block; margin-bottom: 5px; }
    .activity-title { font-size: 15px; font-weight: 600; margin-bottom: 5px; }
    .cost { color: #10b981; font-size: 13px; }
    .description { color: #666; font-size: 13px; margin: 5px 0; line-height: 1.5; }
    .location { color: #94a3b8; font-size: 12px; }
    
    .section { 
      background: linear-gradient(135deg, #faf5ff 0%, #d4ebf2 100%);
      border: 1px solid #a8d8ea;
      border-radius: 12px; 
      padding: 20px; 
      margin-bottom: 20px; 
    }
    .section h3 { color: #5BA4CF; font-size: 18px; margin-bottom: 15px; }
    .section-item { 
      margin-bottom: 10px; 
      padding-bottom: 10px; 
      border-bottom: 1px solid #e9d5ff; 
    }
    .section-item:last-child { border-bottom: none; }
    .section-item strong { font-size: 14px; }
    .section-item .price { color: #10b981; font-size: 12px; margin-left: 5px; }
    .section-item .details { color: #666; font-size: 12px; margin-top: 3px; }
    
    .tips { 
      background: linear-gradient(135deg, #faf5ff 0%, #d4ebf2 100%);
      border: 1px solid #a8d8ea;
      border-radius: 12px; 
      padding: 20px; 
    }
    .tips h3 { color: #5BA4CF; font-size: 18px; margin-bottom: 15px; }
    .tips ul { margin-left: 20px; }
    .tips li { color: #666; font-size: 13px; margin-bottom: 8px; line-height: 1.5; }
    
    @media print {
      body { background: white; padding: 0; }
      .container { box-shadow: none; }
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>${itinerary.title}</h1>
    <p class="overview">${itinerary.overview}</p>
    
    ${itinerary.revealIdeas && itinerary.revealIdeas.length > 0 ? `
      <div class="reveal-section">
        <h2>🎁 How to Reveal the Surprise</h2>
        ${itinerary.revealIdeas.map(reveal => `
          <div class="reveal-idea">
            <h3>${reveal.title}</h3>
            <p>${reveal.description}</p>
            ${reveal.materials && reveal.materials.length > 0 ? `
              <strong style="font-size: 12px; color: #2c5f7d;">Materials needed:</strong>
              <ul>
                ${reveal.materials.map(m => `<li>${m}</li>`).join('')}
              </ul>
            ` : ''}
          </div>
        `).join('')}
      </div>
    ` : ''}
    
    ${itinerary.days.map(day => `
      <div class="day">
        <h3>Day ${day.day}: ${day.theme}</h3>
        
        ${day.dailySurprise ? `
          <div class="daily-surprise">
            <h4>✨ ${day.dailySurprise.title}</h4>
            <p>${day.dailySurprise.description}</p>
          </div>
        ` : ''}
        
        <div class="activity">
          <span class="activity-time">Morning (${day.morning.time})</span>
          <div class="activity-title">${day.morning.activity} <span class="cost">${day.morning.cost}</span></div>
          <div class="description">${day.morning.description}</div>
          <div class="location">📍 ${day.morning.location}</div>
        </div>
        
        <div class="activity">
          <span class="activity-time">Afternoon (${day.afternoon.time})</span>
          <div class="activity-title">${day.afternoon.activity} <span class="cost">${day.afternoon.cost}</span></div>
          <div class="description">${day.afternoon.description}</div>
          <div class="location">📍 ${day.afternoon.location}</div>
        </div>
        
        <div class="activity">
          <span class="activity-time">Evening (${day.evening.time})</span>
          <div class="activity-title">${day.evening.activity} <span class="cost">${day.evening.cost}</span></div>
          <div class="description">${day.evening.description}</div>
          <div class="location">📍 ${day.evening.location}</div>
        </div>
      </div>
    `).join('')}
    
    ${itinerary.hotels && itinerary.hotels.length > 0 ? `
      <div class="section">
        <h3>🏨 Recommended Hotels</h3>
        ${itinerary.hotels.map(hotel => `
          <div class="section-item">
            <div><strong>${hotel.name}</strong> <span class="price">${hotel.priceRange}</span></div>
            <div class="details">📍 ${hotel.area}</div>
          </div>
        `).join('')}
      </div>
    ` : ''}
    
    ${itinerary.restaurants && itinerary.restaurants.length > 0 ? `
      <div class="section">
        <h3>🍽️ Recommended Restaurants</h3>
        ${itinerary.restaurants.map(restaurant => `
          <div class="section-item">
            <div><strong>${restaurant.name}</strong> <span class="price">${restaurant.priceRange}</span></div>
            <div class="details">${restaurant.type}</div>
          </div>
        `).join('')}
      </div>
    ` : ''}
    
    ${itinerary.tips && itinerary.tips.length > 0 ? `
      <div class="tips">
        <h3>💡 Travel Tips</h3>
        <ul>
          ${itinerary.tips.map(tip => `<li>${tip}</li>`).join('')}
        </ul>
      </div>
    ` : ''}
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${itinerary.title.replace(/[^a-z0-9]/gi, '_')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const loadSavedItinerary = (savedTrip) => {
    setItinerary(savedTrip.itinerary);
    setData(savedTrip.formData);
    setStep(2);
    setShowSavedTrips(false);
  };

  const deleteSavedItinerary = (id) => {
    if (confirm('Are you sure you want to delete this saved trip?')) {
      const updated = savedItineraries.filter(trip => trip.id !== id);
      setSavedItineraries(updated);
      localStorage.setItem('tripSparkItineraries', JSON.stringify(updated));
    }
  };

  const generateSurprise = async () => {
    if (!data.recipient || !data.destination || !data.startDate || !data.endDate) {
      alert('Please fill in: recipient, destination, and dates');
      return;
    }

    setLoading(true);
    const days = Math.ceil((new Date(data.endDate) - new Date(data.startDate)) / 86400000) + 1;
    const budgetText = data.budget === 'budget' ? 'Budget-friendly ($-$$)' : 
                       data.budget === 'moderate' ? 'Moderate ($$-$$$)' : 
                       data.budget === 'luxury' ? 'Luxury ($$$-$$$$)' : 
                       data.budget === 'no-limit' ? 'No limit' : 'not specified';

    const prompt = `Create a surprise trip itinerary for ${data.destination}.
RECIPIENT: ${data.recipient}, Relationship: ${data.relationship}, Occasion: ${data.occasion}, Age: ${data.recipientAgeRange || 'not specified'}, Accessibility: ${data.recipientAccessibility.join(', ') || 'none'}, Interests: ${data.interests.join(', ') || 'general'}
PLANNER: Age: ${data.plannerAgeRange || 'not specified'}, Accessibility: ${data.plannerAccessibility.join(', ') || 'none'}
TRIP: ${days} days (${data.startDate} to ${data.endDate}), Budget: ${budgetText}, Transport: ${data.transportation || 'not specified'}

Create unique reveal ideas based on the relationship (${data.relationship}) and occasion (${data.occasion}). Make them creative and personal, not generic.

Respond ONLY with valid JSON (no extra text):
{
  "revealIdeas": [
    {"title": "Creative Reveal Idea 1", "description": "How to reveal this surprise trip in a memorable way", "materials": ["item1", "item2"]},
    {"title": "Alternative Reveal 2", "description": "Different creative way to reveal", "materials": ["item1"]},
    {"title": "Alternative Reveal 3", "description": "Another unique reveal idea", "materials": ["item1"]},
    {"title": "Alternative Reveal 4", "description": "Fourth creative reveal option", "materials": ["item1"]}
  ],
  "title": "Trip title",
  "destination": "${data.destination}",
  "overview": "Overview paragraph",
  "days": [
    {
      "day": 1, 
      "date": "${data.startDate}", 
      "theme": "Theme",
      "dailySurprise": {"title": "Day 1 Surprise", "description": "Small thoughtful surprise for this specific day"},
      "morning": {"time": "9AM", "activity": "Activity", "description": "Description", "cost": "$$", "location": "Location", "bookingUrl": "https://example.com"},
      "afternoon": {"time": "2PM", "activity": "Activity", "description": "Description", "cost": "$$", "location": "Location", "bookingUrl": "https://example.com"},
      "evening": {"time": "7PM", "activity": "Activity", "description": "Description", "cost": "$$$", "location": "Location", "bookingUrl": "https://example.com"}
    }
  ],
  "hotels": [{"name": "Hotel Name", "area": "Area", "priceRange": "$$", "bookingUrl": "https://example.com"}],
  "restaurants": [{"name": "Restaurant", "type": "Cuisine", "priceRange": "$$", "bookingUrl": "https://example.com"}],
  "tips": ["Tip 1", "Tip 2"]
}`;

    try {
      const res = await fetch('/api/generate-itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });

      const apiData = await res.json();
      if (!res.ok) throw new Error(apiData.error?.message || 'Failed');
      
      const text = apiData.content.find(c => c.type === 'text')?.text || '';
      const match = text.match(/\{[\s\S]*\}/);
      
      if (match) {
        const parsed = JSON.parse(match[0]);
        parsed.hotels = parsed.hotels || [];
        parsed.restaurants = parsed.restaurants || [];
        parsed.tips = parsed.tips || [];
        parsed.revealIdeas = parsed.revealIdeas || [];
        setItinerary(parsed);
        setStep(2);
      } else {
        throw new Error('Could not parse response');
      }
    } catch (e) {
      alert('Error: ' + e.message);
    } finally {
      setLoading(false);
    }
  };

  const swapActivity = async (dayIndex, timeOfDay) => {
    setSwappingActivity(`${dayIndex}-${timeOfDay}`);
    const day = itinerary.days[dayIndex];
    const currentActivity = day[timeOfDay];
    
    const prompt = `Suggest ONE alternative ${timeOfDay} activity for ${data.destination}, different from "${currentActivity.activity}". JSON only: {"time": "9AM", "activity": "Name", "description": "Description", "cost": "$$", "location": "Location", "bookingUrl": "https://example.com"}`;

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 500,
          messages: [{ role: 'user', content: prompt }]
        })
      });

      const apiData = await res.json();
      if (!res.ok) throw new Error('Failed');
      
      const text = apiData.content.find(c => c.type === 'text')?.text || '';
      const match = text.match(/\{[\s\S]*\}/);
      
      if (match) {
        const newActivity = JSON.parse(match[0]);
        const updatedItinerary = { ...itinerary };
        updatedItinerary.days[dayIndex][timeOfDay] = newActivity;
        setItinerary(updatedItinerary);
      }
    } catch (e) {
      alert('Error: ' + e.message);
    } finally {
      setSwappingActivity(null);
    }
  };

  const loadAlternatives = async (dayIndex, timeOfDay) => {
    const key = `${dayIndex}-${timeOfDay}`;
    
    if (alternatives[key]) {
      setShowAlternatives(showAlternatives === key ? null : key);
      return;
    }

    setShowAlternatives(key);
    const day = itinerary.days[dayIndex];
    const currentActivity = day[timeOfDay];
    
    const prompt = `Suggest 3 alternative ${timeOfDay} activities for ${data.destination}, different from "${currentActivity.activity}". JSON array: [{"activity": "Name", "description": "Description", "cost": "$$", "location": "Location", "bookingUrl": "https://example.com"}]`;

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 800,
          messages: [{ role: 'user', content: prompt }]
        })
      });

      const apiData = await res.json();
      if (!res.ok) throw new Error('Failed');
      
      const text = apiData.content.find(c => c.type === 'text')?.text || '';
      const match = text.match(/\[[\s\S]*\]/);
      
      if (match) {
        const alts = JSON.parse(match[0]);
        setAlternatives(prev => ({ ...prev, [key]: alts }));
      }
    } catch (e) {
      alert('Error: ' + e.message);
      setShowAlternatives(null);
    }
  };

  const relationshipIcons = {
    partner: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
    spouse: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>,
    honey: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
    parents: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M16 11h6m-3-3v6"/></svg>,
    grandparents: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><circle cx="9" cy="7" r="4"/><circle cx="17" cy="7" r="2"/></svg>,
    children: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="5"/><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/></svg>,
    friend: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    other: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  };

  const occasionIcons = {
    birthday: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16h16"/><path d="M12 11V6"/><path d="M12 6c0-1.1-.9-2-2-2s-2 .9-2 2c0-1.1.9-2 2-2z"/></svg>,
    anniversary: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
    graduation: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>,
    proposal: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M12 19l-2 -2l-3 -3l2 -2"/><path d="M12 19l2 -2l3 -3l-2 -2"/></svg>,
    girlstrip: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><path d="M16 11h6m-3-3v6"/></svg>,
    motherdaughter: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><circle cx="9" cy="7" r="4"/><circle cx="17" cy="10" r="3"/></svg>,
    guystrip: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    justbecause: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
  };

  if (step === 2 && itinerary) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom, #a8d8ea 0%, #e8f4f8 50%, #ffffff 100%)', padding: '20px' }}>
        {/* Map Popup Modal */}
        {showMapPopup !== null && (
          <div 
            style={{ 
              position: 'fixed', 
              top: 0, 
              left: 0, 
              right: 0, 
              bottom: 0, 
              background: 'rgba(0,0,0,0.7)', 
              zIndex: 9999, 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              padding: '20px'
            }}
            onClick={() => setShowMapPopup(null)}
          >
            <div 
              style={{ 
                background: 'white', 
                borderRadius: '16px', 
                padding: '20px', 
                maxWidth: '800px', 
                width: '100%',
                maxHeight: '90vh',
                overflow: 'auto',
                position: 'relative'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setShowMapPopup(null)} 
                style={{ 
                  position: 'absolute', 
                  top: '15px', 
                  right: '15px', 
                  background: '#f0f0f0', 
                  border: 'none', 
                  borderRadius: '50%', 
                  width: '35px', 
                  height: '35px', 
                  cursor: 'pointer', 
                  fontSize: '20px',
                  zIndex: 10,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                ×
              </button>
              
              <h3 style={{ margin: '0 0 15px 0', color: '#5BA4CF', fontSize: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Day {showMapPopup.day} Map - {showMapPopup.theme}
              </h3>
              
              <div style={{ marginBottom: '15px' }}>
                <img 
                  src={`https://maps.googleapis.com/maps/api/staticmap?size=600x400&markers=color:red%7Clabel:M%7C${encodeURIComponent(showMapPopup.morning.location + ', ' + data.destination)}&markers=color:blue%7Clabel:A%7C${encodeURIComponent(showMapPopup.afternoon.location + ', ' + data.destination)}&markers=color:green%7Clabel:E%7C${encodeURIComponent(showMapPopup.evening.location + ', ' + data.destination)}&key=AIzaSyBAg2YtZpujufFZFwWFfDNK70-Ai3ien5A`}
                  alt="Day Map"
                  style={{ width: '100%', borderRadius: '8px', border: '2px solid #e2e8f0' }}
                />
              </div>
              
              <div style={{ background: '#f8f9ff', borderRadius: '8px', padding: '15px' }}>
                <div style={{ marginBottom: '10px' }}>
                  <span style={{ display: 'inline-block', width: '20px', height: '20px', background: 'red', borderRadius: '50%', marginRight: '8px', verticalAlign: 'middle' }}></span>
                  <strong>Morning:</strong> {showMapPopup.morning.location}
                </div>
                <div style={{ marginBottom: '10px' }}>
                  <span style={{ display: 'inline-block', width: '20px', height: '20px', background: 'blue', borderRadius: '50%', marginRight: '8px', verticalAlign: 'middle' }}></span>
                  <strong>Afternoon:</strong> {showMapPopup.afternoon.location}
                </div>
                <div>
                  <span style={{ display: 'inline-block', width: '20px', height: '20px', background: 'green', borderRadius: '50%', marginRight: '8px', verticalAlign: 'middle' }}></span>
                  <strong>Evening:</strong> {showMapPopup.evening.location}
                </div>
              </div>
              
              <button
                onClick={() => {
                  const origin = encodeURIComponent(showMapPopup.morning.location + ', ' + data.destination);
                  const waypoint = encodeURIComponent(showMapPopup.afternoon.location + ', ' + data.destination);
                  const destination = encodeURIComponent(showMapPopup.evening.location + ', ' + data.destination);
                  window.open(`https://www.google.com/maps/dir/?api=1&origin=${origin}&waypoints=${waypoint}&destination=${destination}&travelmode=driving`, '_blank');
                }}
                style={{ 
                  width: '100%', 
                  marginTop: '15px', 
                  padding: '12px', 
                  background: '#5BA4CF', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '8px', 
                  cursor: 'pointer', 
                  fontWeight: '600', 
                  fontSize: '14px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
                  <line x1="8" y1="2" x2="8" y2="18"/>
                  <line x1="16" y1="6" x2="16" y2="22"/>
                </svg>
                Open Full Route in Google Maps
              </button>
            </div>
          </div>
        )}
        
        <div style={{ maxWidth: '900px', margin: '0 auto', background: 'white', borderRadius: '16px', padding: '30px', boxShadow: '0 8px 32px rgba(0,0,0,0.15)' }}>
          <button onClick={() => { setStep(1); setItinerary(null); }} style={{ float: 'right', background: '#f0f0f0', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', fontSize: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>×</button>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '25px' }}>
            <button onClick={() => saveItinerary()} style={{ padding: '10px 14px', background: '#10b981', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
              Save Trip
            </button>
            <button onClick={() => exportToHTML()} style={{ padding: '10px 14px', background: '#5BA4CF', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
              Export HTML
            </button>
            <button onClick={() => window.print()} style={{ padding: '10px 14px', background: '#8b5cf6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
              Print/PDF
            </button>
            <button onClick={() => window.open(`mailto:?subject=${encodeURIComponent('Surprise Trip: ' + itinerary.title)}&body=${encodeURIComponent(itinerary.overview)}`, '_blank')} style={{ padding: '10px 14px', background: '#f0f0f0', color: '#333', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              Email
            </button>
            <button onClick={() => {
              const text = `Check out this surprise trip to ${itinerary.destination}! ${itinerary.title}`;
              const smsUrl = `sms:?&body=${encodeURIComponent(text)}`;
              window.open(smsUrl, '_blank');
            }} style={{ padding: '10px 14px', background: '#10b981', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
              Text/SMS
            </button>
            <button onClick={() => window.open(`mailto:?subject=${encodeURIComponent('Surprise Trip: ' + itinerary.title)}&body=${encodeURIComponent(itinerary.overview + '\n\nView full itinerary at TripSpark Surprise')}`, '_blank')} style={{ padding: '10px 14px', background: '#f0f0f0', color: '#333', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              Email
            </button>
            <button onClick={() => {
              const text = encodeURIComponent(`Check out this amazing trip to ${itinerary.destination}! ${itinerary.title}`);
              const url = encodeURIComponent(window.location.href);
              window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`, '_blank', 'width=600,height=400');
            }} style={{ padding: '10px 14px', background: '#1877f2', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              Facebook
            </button>
            <button onClick={() => {
              const text = encodeURIComponent(`Check out this amazing trip to ${itinerary.destination}! ${itinerary.title}`);
              window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank', 'width=600,height=400');
            }} style={{ padding: '10px 14px', background: '#000000', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              X
            </button>
            <button onClick={() => {
              const text = `Check out this amazing trip to ${itinerary.destination}! ${itinerary.title}`;
              const encoded = encodeURIComponent(text);
              // Try native share first (works on mobile)
              if (navigator.share) {
                navigator.share({ 
                  title: itinerary.title, 
                  text: text,
                  url: window.location.href 
                }).catch((err) => {
                  // If share fails, fallback to WhatsApp
                  window.open(`https://wa.me/?text=${encoded}`, '_blank');
                });
              } else {
                // Desktop - open WhatsApp Web
                window.open(`https://wa.me/?text=${encoded}`, '_blank');
              }
            }} style={{ padding: '10px 14px', background: '#25d366', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              WhatsApp
            </button>
            <button onClick={() => {
              const inviteText = 'Join me in planning this surprise trip on TripSpark Surprise!';
              const inviteUrl = window.location.href;
              if (navigator.share) {
                navigator.share({ 
                  title: 'Join TripSpark Planning', 
                  text: inviteText, 
                  url: inviteUrl 
                }).catch((err) => {
                  // Fallback to clipboard
                  navigator.clipboard.writeText(inviteUrl).then(() => {
                    alert('Link copied to clipboard! Share it with friends to invite them.');
                  }).catch(() => {
                    alert(`Share this link: ${inviteUrl}`);
                  });
                });
              } else {
                // Desktop fallback - copy to clipboard
                navigator.clipboard.writeText(inviteUrl).then(() => {
                  alert('Link copied to clipboard! Share it with friends to invite them.');
                }).catch(() => {
                  alert(`Share this link: ${inviteUrl}`);
                });
              }
            }} style={{ padding: '10px 14px', background: '#8b5cf6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
              Invite
            </button>
          </div>

          <h2 style={{ color: '#5BA4CF', margin: '0 0 15px 0', fontSize: '26px' }}>{itinerary.title}</h2>
          <p style={{ color: '#666', marginBottom: '25px' }}>{itinerary.overview}</p>

          {/* Reveal Ideas Section */}
          {itinerary.revealIdeas && itinerary.revealIdeas.length > 0 && (
            <div style={{ background: 'linear-gradient(135deg, #faf5ff 0%, #d4ebf2 100%)', borderRadius: '12px', padding: '20px', marginBottom: '25px', border: '2px solid #a8d8ea' }}>
              <h3 style={{ margin: '0 0 15px 0', color: '#5BA4CF', fontSize: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 12 20 22 4 22 4 12"/>
                  <rect x="2" y="7" width="20" height="5"/>
                  <line x1="12" y1="22" x2="12" y2="7"/>
                  <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
                  <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
                </svg>
                How to Reveal the Surprise
              </h3>
              
              {/* Main Reveal Idea */}
              <div style={{ background: 'white', borderRadius: '10px', padding: '15px', marginBottom: '12px' }}>
                <h4 style={{ margin: '0 0 8px 0', color: '#5BA4CF', fontSize: '16px' }}>{itinerary.revealIdeas[0].title}</h4>
                <p style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#666' }}>{itinerary.revealIdeas[0].description}</p>
                {itinerary.revealIdeas[0].materials && itinerary.revealIdeas[0].materials.length > 0 && (
                  <div>
                    <strong style={{ fontSize: '12px', color: '#2c5f7d' }}>Materials needed:</strong>
                    <ul style={{ margin: '5px 0 0 20px', padding: 0 }}>
                      {itinerary.revealIdeas[0].materials.map((material, i) => (
                        <li key={i} style={{ fontSize: '12px', color: '#666', marginBottom: '3px' }}>{material}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Alternative Reveal Ideas */}
              {showAllReveals && itinerary.revealIdeas.slice(1).map((reveal, idx) => (
                <div key={idx} style={{ background: 'white', borderRadius: '10px', padding: '15px', marginBottom: '12px' }}>
                  <h4 style={{ margin: '0 0 8px 0', color: '#5BA4CF', fontSize: '16px' }}>{reveal.title}</h4>
                  <p style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#666' }}>{reveal.description}</p>
                  {reveal.materials && reveal.materials.length > 0 && (
                    <div>
                      <strong style={{ fontSize: '12px', color: '#2c5f7d' }}>Materials needed:</strong>
                      <ul style={{ margin: '5px 0 0 20px', padding: 0 }}>
                        {reveal.materials.map((material, i) => (
                          <li key={i} style={{ fontSize: '12px', color: '#666', marginBottom: '3px' }}>{material}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}

              {itinerary.revealIdeas.length > 1 && (
                <button 
                  onClick={() => setShowAllReveals(!showAllReveals)}
                  style={{ padding: '8px 16px', background: '#5BA4CF', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: '600', width: '100%' }}
                >
                  {showAllReveals ? '▲ Show Less' : `▼ Show ${itinerary.revealIdeas.length - 1} More Reveal Ideas`}
                </button>
              )}
            </div>
          )}

          {itinerary.days && itinerary.days.map((day, idx) => (
            <div key={idx} style={{ background: '#f8f9ff', borderRadius: '12px', padding: '20px', marginBottom: '20px', border: '1px solid #e8ecff' }}>
              <h4 style={{ margin: '0 0 15px 0', color: '#5BA4CF', fontSize: '18px' }}>Day {day.day}: {day.theme}</h4>
              
              {/* Daily Surprise */}
              {day.dailySurprise && (
                <div style={{ background: 'linear-gradient(135deg, #faf5ff 0%, #d4ebf2 100%)', borderRadius: '8px', padding: '12px', marginBottom: '15px', border: '1px solid #a8d8ea' }}>
                  <h5 style={{ margin: '0 0 5px 0', color: '#5BA4CF', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="12 2 15 8.5 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.5 12 2"/>
                    </svg>
                    {day.dailySurprise.title}
                  </h5>
                  <p style={{ margin: 0, fontSize: '12px', color: '#2c5f7d' }}>{day.dailySurprise.description}</p>
                </div>
              )}
              {/* Map Link */}
              <div style={{ marginBottom: '15px', borderRadius: '10px', background: 'linear-gradient(135deg, #e8f4f8 0%, #ede9fe 100%)', padding: '20px', textAlign: 'center', border: '2px solid #a8d8ea' }}>
                <div style={{ marginBottom: '12px' }}>
                  <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="#5BA4CF" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <h4 style={{ margin: '0 0 6px 0', color: '#5BA4CF', fontSize: '15px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  Day {day.day} Map
                </h4>
                <p style={{ margin: '0 0 12px 0', color: '#2c5f7d', fontSize: '12px' }}>View all locations for this day</p>
                <button 
                  onClick={() => setShowMapPopup(day)}
                  style={{ 
                    padding: '10px 20px', 
                    background: '#5BA4CF', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '8px', 
                    cursor: 'pointer', 
                    fontWeight: '600', 
                    fontSize: '13px', 
                    boxShadow: '0 4px 12px rgba(124, 58, 237, 0.3)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
                    <line x1="8" y1="2" x2="8" y2="18"/>
                    <line x1="16" y1="6" x2="16" y2="22"/>
                  </svg>
                  View Map
                </button>
              </div>

              {['morning', 'afternoon', 'evening'].map(time => {
                const activity = day[time];
                const altKey = `${idx}-${time}`;
                return (
                  <div key={time} style={{ marginBottom: '15px', padding: '12px', background: 'white', borderRadius: '8px' }}>
                    <strong style={{ color: '#5BA4CF', fontSize: '14px', display: 'block', marginBottom: '5px' }}>{time.charAt(0).toUpperCase() + time.slice(1)} ({activity.time})</strong>
                    <p style={{ margin: '0 0 5px 0', fontSize: '15px', fontWeight: '600' }}>{activity.activity} <span style={{ color: '#10b981', fontSize: '13px' }}>{activity.cost}</span></p>
                    <p style={{ margin: '0 0 5px 0', color: '#666', fontSize: '13px' }}>{activity.description}</p>
                    <p style={{ margin: '0 0 10px 0', color: '#94a3b8', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                      {activity.location}
                    </p>
                    
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <button onClick={() => swapActivity(idx, time)} disabled={swappingActivity === altKey} style={{ padding: '6px 12px', background: '#5BA4CF', color: 'white', border: 'none', borderRadius: '6px', fontSize: '11px', cursor: 'pointer', fontWeight: '600' }}>
                        {swappingActivity === altKey ? '...' : '🔄 Swap'}
                      </button>
                      <button onClick={() => loadAlternatives(idx, time)} style={{ padding: '6px 12px', background: '#f0f0f0', color: '#333', border: 'none', borderRadius: '6px', fontSize: '11px', cursor: 'pointer', fontWeight: '600' }}>
                        📋 Alternatives
                      </button>
                      {activity.bookingUrl && (
                        <button onClick={() => window.open(activity.bookingUrl, '_blank')} style={{ padding: '6px 12px', background: '#10b981', color: 'white', border: 'none', borderRadius: '6px', fontSize: '11px', cursor: 'pointer', fontWeight: '600' }}>
                          Book Now
                        </button>
                      )}
                    </div>
                    
                    {showAlternatives === altKey && alternatives[altKey] && (
                      <div style={{ marginTop: '10px', padding: '10px', background: '#f8fafc', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                        <strong style={{ display: 'block', marginBottom: '8px', fontSize: '12px', color: '#5BA4CF' }}>Alternative Options:</strong>
                        {alternatives[altKey].map((alt, i) => (
                          <div key={i} style={{ marginBottom: '8px', paddingBottom: '8px', borderBottom: i < alternatives[altKey].length - 1 ? '1px solid #e2e8f0' : 'none' }}>
                            <p style={{ margin: '0 0 3px 0', fontSize: '13px', fontWeight: '600' }}>{alt.activity} <span style={{ color: '#10b981', fontSize: '11px' }}>{alt.cost}</span></p>
                            <p style={{ margin: '0 0 3px 0', fontSize: '11px', color: '#666' }}>{alt.description}</p>
                            <p style={{ margin: '0 0 8px 0', fontSize: '11px', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                                <circle cx="12" cy="10" r="3"/>
                              </svg>
                              {alt.location}
                            </p>
                            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                              <button 
                                onClick={() => {
                                  const updatedItinerary = { ...itinerary };
                                  updatedItinerary.days[idx][time] = alt;
                                  setItinerary(updatedItinerary);
                                  setShowAlternatives(null);
                                }}
                                style={{ padding: '5px 12px', background: '#5BA4CF', color: 'white', border: 'none', borderRadius: '5px', fontSize: '11px', cursor: 'pointer', fontWeight: '600' }}
                              >
                                ↻ Use This Instead
                              </button>
                              {alt.bookingUrl && (
                                <button onClick={() => window.open(alt.bookingUrl, '_blank')} style={{ padding: '5px 12px', background: '#10b981', color: 'white', border: 'none', borderRadius: '5px', fontSize: '11px', cursor: 'pointer', fontWeight: '600' }}>
                                  Book
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}

          {itinerary.hotels && itinerary.hotels.length > 0 && (
            <div style={{ background: 'linear-gradient(135deg, #faf5ff 0%, #d4ebf2 100%)', borderRadius: '12px', padding: '20px', marginBottom: '20px', border: '1px solid #a8d8ea' }}>
              <h3 style={{ margin: '0 0 15px 0', color: '#5BA4CF', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 21h18"/>
                  <path d="M9 8h1"/>
                  <path d="M9 12h1"/>
                  <path d="M9 16h1"/>
                  <path d="M14 8h1"/>
                  <path d="M14 12h1"/>
                  <path d="M14 16h1"/>
                  <path d="M6 3h12v18H6z"/>
                </svg>
                Recommended Hotels
              </h3>
              {itinerary.hotels.map((hotel, i) => (
                <div key={i} style={{ marginBottom: '10px', paddingBottom: '10px', borderBottom: i < itinerary.hotels.length - 1 ? '1px solid #e9d5ff' : 'none' }}>
                  <p style={{ margin: '0 0 3px 0', fontSize: '14px', fontWeight: '600' }}>{hotel.name} <span style={{ color: '#10b981', fontSize: '12px' }}>{hotel.priceRange}</span></p>
                  <p style={{ margin: '0', fontSize: '12px', color: '#666', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                    {hotel.area}
                  </p>
                  {hotel.bookingUrl && (
                    <button onClick={() => window.open(hotel.bookingUrl, '_blank')} style={{ marginTop: '5px', padding: '5px 10px', background: '#5BA4CF', color: 'white', border: 'none', borderRadius: '5px', fontSize: '11px', cursor: 'pointer', fontWeight: '600' }}>
                      Book Hotel
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {itinerary.restaurants && itinerary.restaurants.length > 0 && (
            <div style={{ background: 'linear-gradient(135deg, #faf5ff 0%, #d4ebf2 100%)', borderRadius: '12px', padding: '20px', marginBottom: '20px', border: '1px solid #a8d8ea' }}>
              <h3 style={{ margin: '0 0 15px 0', color: '#5BA4CF', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/>
                  <path d="M7 2v20"/>
                  <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>
                </svg>
                Recommended Restaurants
              </h3>
              {itinerary.restaurants.map((restaurant, i) => (
                <div key={i} style={{ marginBottom: '10px', paddingBottom: '10px', borderBottom: i < itinerary.restaurants.length - 1 ? '1px solid #e9d5ff' : 'none' }}>
                  <p style={{ margin: '0 0 3px 0', fontSize: '14px', fontWeight: '600' }}>{restaurant.name} <span style={{ color: '#10b981', fontSize: '12px' }}>{restaurant.priceRange}</span></p>
                  <p style={{ margin: '0', fontSize: '12px', color: '#666' }}>{restaurant.type}</p>
                  {restaurant.bookingUrl && (
                    <button onClick={() => window.open(restaurant.bookingUrl, '_blank')} style={{ marginTop: '5px', padding: '5px 10px', background: '#5BA4CF', color: 'white', border: 'none', borderRadius: '5px', fontSize: '11px', cursor: 'pointer', fontWeight: '600' }}>
                      Reserve Table
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {itinerary.tips && itinerary.tips.length > 0 && (
            <div style={{ background: 'linear-gradient(135deg, #faf5ff 0%, #d4ebf2 100%)', borderRadius: '12px', padding: '20px', border: '1px solid #a8d8ea' }}>
              <h3 style={{ margin: '0 0 15px 0', color: '#5BA4CF', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/>
                  <path d="M9 18h6"/>
                  <path d="M10 22h4"/>
                </svg>
                Travel Tips
              </h3>
              <ul style={{ margin: 0, paddingLeft: '20px' }}>
                {itinerary.tips.map((tip, i) => (
                  <li key={i} style={{ marginBottom: '8px', fontSize: '13px', color: '#666' }}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom, #a8d8ea 0%, #e8f4f8 50%, #ffffff 100%)' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap');
        
        * {
          font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        select {
          background-color: white !important;
          color: #334155 !important;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
          font-weight: 500 !important;
        }
        select option {
          background-color: white !important;
          background: white !important;
          color: #334155 !important;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
          font-weight: 500 !important;
          padding: 8px !important;
        }
        select option:checked {
          background-color: white !important;
          background: white !important;
        }
        select:focus option:checked {
          background: linear-gradient(white, white) !important;
        }
      `}</style>
      <div style={{ background: '#5BA4CF', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{ 
              width: '60px', 
              height: '60px', 
              borderRadius: '8px',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(255,255,255,0.1)'
            }}>
              <img 
                src="/logo.png"
                alt="Sugar Box Travel"
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>
            <h1 style={{ margin: 0, fontSize: '26px', color: 'white', fontFamily: 'Montserrat, sans-serif', fontWeight: '700' }}>Create your Sweet Escape</h1>
          </div>
          <button 
            onClick={() => setShowSavedTrips(!showSavedTrips)}
            style={{ padding: '8px 16px', background: 'white', color: '#5BA4CF', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/>
              <polyline points="17 21 17 13 7 13 7 21"/>
              <polyline points="7 3 7 8 15 8"/>
            </svg>
            My Saved Trips ({savedItineraries.length})
          </button>
        </div>
      </div>

      <div style={{ maxWidth: '700px', margin: '15px auto', padding: '0 15px' }}>
        {showSavedTrips && (
          <div style={{ background: 'white', borderRadius: '16px', padding: '20px', marginBottom: '15px', boxShadow: '0 4px 20px rgba(0,0,0,0.15)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <h2 style={{ margin: 0, fontSize: '20px', color: '#5BA4CF' }}>My Saved Trips</h2>
              <button onClick={() => setShowSavedTrips(false)} style={{ background: '#f0f0f0', border: 'none', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', fontSize: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>×</button>
            </div>
            {savedItineraries.length === 0 ? (
              <p style={{ color: '#666', textAlign: 'center', padding: '20px' }}>No saved trips yet. Create an itinerary and click "Save Trip" to save it!</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {savedItineraries.map(trip => (
                  <div key={trip.id} style={{ background: '#f8f9ff', borderRadius: '10px', padding: '15px', border: '1px solid #e8ecff' }}>
                    <h3 style={{ margin: '0 0 5px 0', fontSize: '16px', color: '#5BA4CF' }}>{trip.itinerary.title}</h3>
                    <p style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#666' }}>{trip.itinerary.destination}</p>
                    <p style={{ margin: '0 0 10px 0', fontSize: '12px', color: '#94a3b8' }}>Saved: {new Date(trip.savedDate).toLocaleDateString()}</p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => loadSavedItinerary(trip)} style={{ padding: '6px 12px', background: '#5BA4CF', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>View</button>
                      <button onClick={() => deleteSavedItinerary(trip.id)} style={{ padding: '6px 12px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        
        <div style={{ 
          padding: '30px 0 20px 0',
          textAlign: 'center',
          background: 'transparent'
        }}>
          {/* Title removed - now in header */}
        </div>

        <div style={{ background: 'white', borderRadius: '16px', padding: '30px', marginBottom: '15px', boxShadow: '0 8px 32px rgba(0,0,0,0.15)' }}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', fontSize: '14px', color: '#1e293b' }}>Who are you surprising? *</label>
            <input
              type="text"
              placeholder="e.g., Sarah, Mom, Alex"
              value={data.recipient}
              onChange={(e) => setData({...data, recipient: e.target.value})}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1.5px solid #e2e8f0', boxSizing: 'border-box', fontSize: '14px' }}
            />
          </div>

          <div style={{ borderLeft: '3px solid #5BA4CF', paddingLeft: '15px', marginBottom: '20px', background: '#f0f9ff', padding: '15px', borderRadius: '8px' }}>
            <h3 style={{ margin: '0 0 12px 0', color: '#5BA4CF', fontSize: '15px', fontWeight: '600' }}>
              About {data.recipient || 'Recipient'}
            </h3>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500', fontSize: '12px', color: '#64748b' }}>Age Range</label>
              <select value={data.recipientAgeRange} onChange={(e) => setData({...data, recipientAgeRange: e.target.value})} style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1.5px solid #e2e8f0', fontSize: '12px', fontWeight: '500', color: '#334155', backgroundColor: 'white', fontFamily: 'inherit' }}>
                <option value="">Select</option>
                <option value="child">Child (0-12)</option>
                <option value="teen">Teen (13-17)</option>
                <option value="young-adult">Young Adult (18-30)</option>
                <option value="adult">Adult (31-55)</option>
                <option value="senior">Senior (56+)</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500', fontSize: '12px', color: '#64748b' }}>Accessibility</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
                {['Wheelchair', 'Mobility', 'Hearing', 'Visual', 'Dietary', 'None'].map(a => (
                  <button
                    key={a.toLowerCase()}
                    onClick={() => {
                      const value = a.toLowerCase();
                      if (value === 'none') {
                        setData({...data, recipientAccessibility: ['none']});
                      } else {
                        const current = data.recipientAccessibility.includes('none') ? [] : data.recipientAccessibility;
                        setData({...data, recipientAccessibility: current.includes(value) ? current.filter(x => x !== value) : [...current, value]});
                      }
                    }}
                    style={{
                      padding: '6px 8px',
                      border: '1.5px solid',
                      borderColor: data.recipientAccessibility.includes(a.toLowerCase()) ? '#5BA4CF' : '#e2e8f0',
                      background: data.recipientAccessibility.includes(a.toLowerCase()) ? '#f0f9ff' : 'white',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '11px',
                      fontWeight: '500',
                      color: data.recipientAccessibility.includes(a.toLowerCase()) ? '#5BA4CF' : '#64748b',
                      textAlign: 'center'
                    }}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '13px', color: '#334155' }}>
              {data.recipient ? `${data.recipient} is my...` : 'They are my...'}
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
              {Object.entries(relationshipIcons).map(([id, icon]) => (
                <button
                  key={id}
                  onClick={() => setData({...data, relationship: id})}
                  style={{
                    padding: '8px 4px',
                    border: '1.5px solid',
                    borderColor: data.relationship === id ? '#5BA4CF' : '#e2e8f0',
                    background: data.relationship === id ? '#eef2ff' : 'white',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '10px',
                    fontWeight: '500',
                    color: '#334155',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '16px', marginBottom: '2px' }}>{icon}</div>
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div style={{ borderLeft: '3px solid #2c5f7d', paddingLeft: '15px', marginBottom: '20px', background: '#f0f9ff', padding: '15px', borderRadius: '8px' }}>
            <h3 style={{ margin: '0 0 12px 0', color: '#2c5f7d', fontSize: '15px', fontWeight: '600' }}>About You</h3>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500', fontSize: '12px', color: '#64748b' }}>Age</label>
              <select value={data.plannerAgeRange} onChange={(e) => setData({...data, plannerAgeRange: e.target.value})} style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1.5px solid #e2e8f0', fontSize: '12px', fontWeight: '500', color: '#334155', backgroundColor: 'white', fontFamily: 'inherit' }}>
                <option value="">Select</option>
                <option value="child">Child (0-12)</option>
                <option value="teen">Teen (13-17)</option>
                <option value="young-adult">Young Adult (18-30)</option>
                <option value="adult">Adult (31-55)</option>
                <option value="senior">Senior (56+)</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500', fontSize: '12px', color: '#64748b' }}>Accessibility</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
                {['Wheelchair', 'Mobility', 'Hearing', 'Visual', 'Dietary', 'None'].map(a => (
                  <button
                    key={a.toLowerCase()}
                    onClick={() => {
                      const value = a.toLowerCase();
                      if (value === 'none') {
                        setData({...data, plannerAccessibility: ['none']});
                      } else {
                        const current = data.plannerAccessibility.includes('none') ? [] : data.plannerAccessibility;
                        setData({...data, plannerAccessibility: current.includes(value) ? current.filter(x => x !== value) : [...current, value]});
                      }
                    }}
                    style={{
                      padding: '6px 8px',
                      border: '1.5px solid',
                      borderColor: data.plannerAccessibility.includes(a.toLowerCase()) ? '#2c5f7d' : '#e2e8f0',
                      background: data.plannerAccessibility.includes(a.toLowerCase()) ? '#f0f9ff' : 'white',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '11px',
                      fontWeight: '500',
                      color: data.plannerAccessibility.includes(a.toLowerCase()) ? '#2c5f7d' : '#64748b',
                      textAlign: 'center'
                    }}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '13px', color: '#334155' }}>Occasion</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
              {Object.entries(occasionIcons).map(([id, icon]) => (
                <button
                  key={id}
                  onClick={() => setData({...data, occasion: id})}
                  style={{
                    padding: '8px 4px',
                    border: '1.5px solid',
                    borderColor: data.occasion === id ? '#5BA4CF' : '#e2e8f0',
                    background: data.occasion === id ? '#eef2ff' : 'white',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '10px',
                    fontWeight: '500',
                    color: '#334155',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: '16px', marginBottom: '2px' }}>{icon}</div>
                  {id === 'girlstrip' ? "Girl's Trip" : id === 'motherdaughter' ? 'Mom/Daughter' : id === 'guystrip' ? "Guy's Trip" : id === 'justbecause' ? 'Just Because' : id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600', fontSize: '13px', color: '#334155' }}>Destination *</label>
            <input
              type="text"
              placeholder="Paris, Tokyo, Maldives..."
              value={data.destination}
              onChange={(e) => setData({...data, destination: e.target.value})}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1.5px solid #e2e8f0', boxSizing: 'border-box', fontSize: '14px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '13px', color: '#334155' }}>Interests</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px' }}>
              {['Culture', 'Food', 'Adventure', 'Relaxation', 'Nightlife', 'Nature', 'Shopping', 'Art', 'Sports'].map((int, i) => (
                <button
                  key={int.toLowerCase()}
                  onClick={() => {
                    const current = data.interests;
                    const value = int.toLowerCase();
                    setData({...data, interests: current.includes(value) ? current.filter(item => item !== value) : [...current, value]});
                  }}
                  style={{
                    padding: '8px 10px',
                    border: '1.5px solid',
                    borderColor: data.interests.includes(int.toLowerCase()) ? '#5BA4CF' : '#e2e8f0',
                    background: data.interests.includes(int.toLowerCase()) ? '#eef2ff' : 'white',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: '500',
                    color: data.interests.includes(int.toLowerCase()) ? '#5BA4CF' : '#64748b',
                    textAlign: 'center'
                  }}
                >
                  {int}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '13px', color: '#334155' }}>Budget</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
              {[
                { id: 'budget', label: 'Budget', desc: '$-$$' },
                { id: 'moderate', label: 'Moderate', desc: '$$-$$$' },
                { id: 'luxury', label: 'Luxury', desc: '$$$' },
                { id: 'no-limit', label: 'No Limit', desc: '$$$$' }
              ].map(b => (
                <button
                  key={b.id}
                  onClick={() => setData({...data, budget: b.id})}
                  style={{
                    padding: '10px',
                    border: '1.5px solid',
                    borderColor: data.budget === b.id ? '#5BA4CF' : '#e2e8f0',
                    background: data.budget === b.id ? '#eef2ff' : 'white',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    textAlign: 'left'
                  }}
                >
                  <div style={{ fontWeight: '600', fontSize: '12px', color: '#334155' }}>{b.label}</div>
                  <div style={{ fontSize: '10px', color: '#64748b' }}>{b.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600', fontSize: '13px', color: '#334155' }}>Transportation</label>
            <select value={data.transportation} onChange={(e) => setData({...data, transportation: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1.5px solid #e2e8f0', fontSize: '13px', fontWeight: '500', color: '#334155', backgroundColor: 'white', fontFamily: 'inherit' }}>
              <option value="">Select</option>
              <option value="flying">Flying</option>
              <option value="driving">Driving</option>
              <option value="train">Train</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600', fontSize: '13px', color: '#334155' }}>Additional Details</label>
            <textarea
              placeholder="Any special requests..."
              value={data.additionalDetails}
              onChange={(e) => setData({...data, additionalDetails: e.target.value})}
              rows="2"
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1.5px solid #e2e8f0', boxSizing: 'border-box', fontFamily: 'inherit', fontSize: '13px', resize: 'vertical' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600', fontSize: '13px', color: '#334155' }}>Start *</label>
              <input 
                type="date" 
                value={data.startDate} 
                onChange={(e) => {
                  setData({...data, startDate: e.target.value});
                  // If end date is not set or is before start date, set it to same month
                  if (!data.endDate || new Date(data.endDate) < new Date(e.target.value)) {
                    const startDate = new Date(e.target.value);
                    const suggestedEndDate = new Date(startDate);
                    suggestedEndDate.setDate(startDate.getDate() + 3); // Default to 3 days later
                    setData(prev => ({...prev, startDate: e.target.value, endDate: suggestedEndDate.toISOString().split('T')[0]}));
                  }
                }} 
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1.5px solid #e2e8f0', boxSizing: 'border-box', fontSize: '13px' }} 
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600', fontSize: '13px', color: '#334155' }}>End *</label>
              <input 
                type="date" 
                value={data.endDate} 
                onChange={(e) => setData({...data, endDate: e.target.value})} 
                min={data.startDate}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1.5px solid #e2e8f0', boxSizing: 'border-box', fontSize: '13px' }} 
              />
            </div>
          </div>
        </div>

        <button
          onClick={generateSurprise}
          disabled={loading}
          type="button"
          style={{
            width: '100%',
            padding: '14px',
            background: loading ? '#cbd5e1' : 'linear-gradient(135deg, #5BA4CF 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            fontSize: '15px',
            fontWeight: '700',
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: loading ? 'none' : '0 6px 20px rgba(102, 126, 234, 0.4)'
          }}
        >
          {loading ? 'Creating Your Surprise...' : 'Generate Surprise Itinerary'}
        </button>
      </div>
    </div>
  );
}
