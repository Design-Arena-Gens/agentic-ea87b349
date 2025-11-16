'use client'

export default function Home() {
  const schedule = [
    {
      time: "5:30 AM - 6:00 AM",
      activity: "Wake Up & Hydration",
      description: "Start your day with 2 glasses of warm water. Ahmedabad mornings are pleasant, perfect for early rising."
    },
    {
      time: "6:00 AM - 7:00 AM",
      activity: "Morning Exercise",
      description: "Yoga or jogging at Sabarmati Riverfront, Kankaria Lake, or indoor exercises. Best time before heat intensifies."
    },
    {
      time: "7:30 AM - 8:30 AM",
      activity: "Breakfast",
      description: "Healthy breakfast with proteins and complex carbs. See diet plan below."
    },
    {
      time: "9:00 AM - 1:00 PM",
      activity: "Work/Study",
      description: "Stay hydrated. Keep water bottle nearby. Ahmedabad gets hot, drink water every hour."
    },
    {
      time: "1:00 PM - 2:00 PM",
      activity: "Lunch Break",
      description: "Balanced meal with vegetables, proteins, and whole grains. See diet plan."
    },
    {
      time: "2:00 PM - 6:00 PM",
      activity: "Work/Study",
      description: "Continue hydrating. Light healthy snacks if needed (fruits, nuts)."
    },
    {
      time: "6:00 PM - 7:00 PM",
      activity: "Evening Exercise",
      description: "Walk, gym, or sports. Best time after peak heat hours."
    },
    {
      time: "7:30 PM - 8:30 PM",
      activity: "Dinner",
      description: "Light dinner, avoid heavy foods. See diet plan below."
    },
    {
      time: "9:00 PM - 10:00 PM",
      activity: "Relaxation",
      description: "Reading, meditation, or light activities. Avoid screens 30 mins before sleep."
    },
    {
      time: "10:00 PM",
      activity: "Sleep",
      description: "Aim for 7-8 hours of quality sleep. Keep room cool and dark."
    }
  ]

  const dietPlan = {
    breakfast: {
      time: "7:30 AM - 8:30 AM",
      options: [
        "Option 1: Poha with vegetables + Green tea + 1 banana",
        "Option 2: Dhokla (2 pieces) + Sprouts salad + Buttermilk",
        "Option 3: Oats with milk + Almonds (5-6) + Apple",
        "Option 4: Thepla (2) with curd + Orange juice",
        "Option 5: Idli (3) with sambar + Coconut chutney"
      ]
    },
    midMorning: {
      time: "11:00 AM",
      options: [
        "1 seasonal fruit (mango in summer, guava in winter)",
        "Coconut water (excellent for Ahmedabad heat)",
        "Green tea with 4-5 almonds"
      ]
    },
    lunch: {
      time: "1:00 PM - 2:00 PM",
      options: [
        "2 rotis (whole wheat) + 1 bowl dal + Mixed vegetable curry + Salad + Buttermilk",
        "Brown rice (1 bowl) + Kadhi + Bhindi sabzi + Cucumber salad + Curd",
        "Khichdi with vegetables + Raita + Papad + Salad",
        "Bajra roti (2) + Ringan bharta + Dal + Salad + Chaas"
      ]
    },
    eveningSnack: {
      time: "5:00 PM - 5:30 PM",
      options: [
        "Masala tea + Khakhra (2) with peanut butter",
        "Roasted chana + Lemon water",
        "Fruit chat (seasonal fruits with chat masala)",
        "Sprouts chat + Green tea"
      ]
    },
    dinner: {
      time: "7:30 PM - 8:30 PM",
      options: [
        "2 rotis + Mixed dal + Light vegetable curry + Salad",
        "Vegetable soup + 1 roti + Paneer bhurji + Cucumber salad",
        "Khichdi + Curd + Roasted papad + Salad",
        "Dalia (savory) + Vegetable curry + Buttermilk"
      ]
    }
  }

  return (
    <div className="container">
      <div className="header">
        <h1>🏃‍♂️ Ahmedabad Health Routine</h1>
        <p>Your personalized daily schedule and diet plan for staying healthy in Ahmedabad</p>
      </div>

      <div className="grid">
        <div className="card">
          <h2>📅 Daily Schedule</h2>
          {schedule.map((item, index) => (
            <div key={index} className="schedule-item">
              <div className="time">{item.time}</div>
              <h3>{item.activity}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <div className="card">
          <h2>🍽️ Diet Plan</h2>

          <div className="meal-item">
            <div className="time">{dietPlan.breakfast.time}</div>
            <h3>Breakfast (નાસ્તો)</h3>
            <ul>
              {dietPlan.breakfast.options.map((option, index) => (
                <li key={index}>{option}</li>
              ))}
            </ul>
          </div>

          <div className="meal-item">
            <div className="time">{dietPlan.midMorning.time}</div>
            <h3>Mid-Morning Snack</h3>
            <ul>
              {dietPlan.midMorning.options.map((option, index) => (
                <li key={index}>{option}</li>
              ))}
            </ul>
          </div>

          <div className="meal-item">
            <div className="time">{dietPlan.lunch.time}</div>
            <h3>Lunch (જમવાનું)</h3>
            <ul>
              {dietPlan.lunch.options.map((option, index) => (
                <li key={index}>{option}</li>
              ))}
            </ul>
          </div>

          <div className="meal-item">
            <div className="time">{dietPlan.eveningSnack.time}</div>
            <h3>Evening Snack</h3>
            <ul>
              {dietPlan.eveningSnack.options.map((option, index) => (
                <li key={index}>{option}</li>
              ))}
            </ul>
          </div>

          <div className="meal-item">
            <div className="time">{dietPlan.dinner.time}</div>
            <h3>Dinner (રાત્રિભોજન)</h3>
            <ul>
              {dietPlan.dinner.options.map((option, index) => (
                <li key={index}>{option}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="tips">
        <h2>💡 Health Tips for Ahmedabad Climate</h2>
        <ul>
          <li><strong>Hydration is Key:</strong> Drink 3-4 liters of water daily. Ahmedabad heat requires extra hydration.</li>
          <li><strong>Best Exercise Times:</strong> Early morning (6-7 AM) or evening (6-7 PM) to avoid peak heat.</li>
          <li><strong>Use Sunscreen:</strong> Apply SPF 30+ when going out during daytime.</li>
          <li><strong>Local Superfoods:</strong> Include buttermilk (chaas), coconut water, and seasonal fruits.</li>
          <li><strong>Avoid Street Food:</strong> During monsoon especially. Stick to home-cooked meals.</li>
          <li><strong>Air Quality:</strong> Use air purifiers if needed. Exercise indoors on high pollution days.</li>
          <li><strong>Popular Exercise Spots:</strong> Sabarmati Riverfront, Kankaria Lakefront, Law Garden for walking.</li>
          <li><strong>Stay Cool:</strong> Use AC/cooler wisely. Keep room temperature around 24-26°C for sleep.</li>
          <li><strong>Yoga Centers:</strong> Many available - Divya Yoga, Yoga Niketan, or practice at home.</li>
          <li><strong>Regular Check-ups:</strong> Visit doctor every 6 months for health screening.</li>
        </ul>

        <div className="highlight">
          <h3>🌡️ Summer Special (March-June)</h3>
          <p>During Ahmedabad's intense summer, increase water intake to 4-5 liters. Include ORS/electrolyte drinks. Wear light cotton clothes. Avoid outdoor activities between 11 AM - 4 PM. Increase intake of cooling foods like cucumber, watermelon, and buttermilk.</p>
        </div>

        <div className="highlight">
          <h3>🍂 Winter Special (November-February)</h3>
          <p>Morning fog and pollution can affect breathing. Consider indoor exercises if air quality is poor. Include warm foods like bajra rotla, methi thepla, and hot soups. Increase protein intake. Good time for outdoor activities throughout the day.</p>
        </div>
      </div>
    </div>
  )
}
