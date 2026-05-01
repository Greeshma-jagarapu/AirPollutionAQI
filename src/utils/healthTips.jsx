// const healthTips = [
//     {
//         images: [],
//         tips: []
//     },
//     {
//         images: [],
//         tips: []
//     },
//     {
//         images: [],
//         tips: []
//     },
//     {
//         images: [],
//         tips: []
//     },
//     {
//         images: [],
//         tips: []
//     },
// ]

const healthTips2 = {
  good: [
    { icon: "✅", text: "Air quality is safe for everyone." },
    { icon: "💨", text: "Go for outdoor walks or exercise." },
    { icon: "🌳", text: "Keep windows open for fresh air." },
    { icon: "😌", text: "No precautions needed." },
  ],
  moderate: [
    { icon: "⚠️", text: "Sensitive people should limit outdoor activity." },
    { icon: "🏠", text: "Keep windows closed during pollution hours." },
    { icon: "💧", text: "Stay hydrated." },
    { icon: "😷", text: "Use a mask if needed." },
  ],
  unhealthy: [
    { icon: "🚫", text: "Avoid outdoor exercise." },
    { icon: "🏠", text: "Stay indoors." },
    { icon: "😷", text: "Wear N95 or equivalent mask." },
    { icon: "📱", text: "Check AQI updates regularly." },
  ],
};

export const healthTips = [
   {level: 1,
    summary:
      "Air quality is considered satisfactory, and air pollution poses little or no risk.",
    tips: [
      {
        text: "🌳 Spend more time outdoors; it’s a great time for jogging or cycling.",
      },

      { text: "💨 Keep windows open to let in fresh air." },

      { text: "🌿 Add indoor plants to maintain healthy air inside." },

      { text: "🧘 Practice breathing exercises to improve lung health." },
    ],
  },
  { level: 2,
    summary:
      "Air quality is acceptable, but there may be a concern for some people.",
    tips: [
      { text: "🚶 Prefer outdoor activities in the early morning or evening." },

      {
        text: "🏠 Keep your house ventilated but avoid heavy outdoor exercise near traffic.",
      },

      { text: "🫁 Stay hydrated to reduce throat and lung irritation." },

      { text: "🍃 Use an air purifier indoors if possible." },
    ],
  },
  { level: 3,
    summary:
      "Sensitive individuals (children, elderly, asthmatics) may experience health effects.",
    tips: [
      {
        text: "😷 People with asthma or heart issues should reduce outdoor activities.",
      },

      { text: "🪟 Keep windows closed during peak pollution hours." },

      { text: "💧 Drink plenty of water to help flush out toxins." },

      { text: "🚗 Avoid busy roads or high-traffic areas while walking." },
    ],
  },
  { level: 4,
    summary: "Everyone may start to experience health effects.",
    tips: [
      { text: "🏠 Stay indoors as much as possible." },

      { text: "😷 Wear a certified N95 mask if you must go outside." },

      {
        text: "🧼 Use wet mops and clean surfaces often to reduce indoor dust.",
      },

      {
        text: "🍎 Eat antioxidant-rich foods (fruits, vegetables) to protect lungs.",
      },
    ],
  },
  { level: 5,
    summary:
      "Health warnings of emergency conditions — the entire population is affected.",
    tips: [
      { text: "🚫 Avoid all outdoor physical activities." },

      { text: "🪟 Keep windows and doors tightly closed." },

      {
        text: "🌬️ Use air purifiers and keep indoor plants that absorb toxins.",
      },

      {
        text: "☣️ Follow local health advisories and seek medical attention if you feel unwell.",
      },
    ],
  },
];
