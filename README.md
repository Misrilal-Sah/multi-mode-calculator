# 🧮 Multi-Mode Smart Calculator

A feature-rich, modern calculator application built with React.js featuring multiple calculation modes, beautiful themes, and offline support.


## ✨ Features

### Calculator Modes
| Mode | Description |
|------|-------------|
| 🔢 **Basic** | Standard arithmetic operations with memory functions |
| 🔬 **Scientific** | Trigonometric, logarithmic, power, and factorial functions |
| 📏 **Unit Converter** | Length, weight, temperature, area, volume, speed, time |
| 💱 **Currency** | Live exchange rates for 15+ currencies |
| ⚖️ **BMI Calculator** | Body Mass Index with visual health indicators |
| 📅 **Date Calculator** | Date difference and add/subtract days |
| 🧾 **Bill Splitter** | Tip calculator with per-person breakdown |

### Visual Enhancements
- 🎨 **6 Color Themes** - Default, Blue, Green, Purple, Pink, Ocean, Orange
- 🌓 **Dark/Light Mode** - Easy toggle in settings
- ✨ **Animated Background** - Subtle gradient animation
- 🎉 **Confetti Effect** - Celebration on calculation!
- 📱 **Fully Responsive** - Works on all screen sizes

### Quality of Life
- ⌨️ **Full Keyboard Support** - Type calculations naturally
- 📋 **Copy to Clipboard** - One-click result copying
- 📜 **Calculation History** - Reuse previous calculations
- 💾 **Offline Support** - Works without internet (PWA)
- 📲 **Installable** - Add to home screen

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/Misrilal-Sah/multi-mode-calculator.git

# Navigate to project
cd multi-mode-calculator

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.


## 🛠️ Tech Stack

- **React.js** - UI framework
- **Vite** - Build tool
- **CSS3** - Custom styling with CSS variables
- **PWA** - Service worker for offline support

## 📁 Project Structure

```
Calculator/
├── public/
│   ├── calculator.svg    # App icon
│   ├── manifest.json     # PWA manifest
│   └── sw.js             # Service worker
├── src/
│   ├── components/
│   │   ├── BasicKeypad.jsx
│   │   ├── ScientificKeypad.jsx
│   │   ├── UnitConverter.jsx
│   │   ├── CurrencyConverter.jsx
│   │   ├── BMICalculator.jsx
│   │   ├── DateCalculator.jsx
│   │   ├── BillSplitter.jsx
│   │   ├── Display.jsx
│   │   ├── HistoryPanel.jsx
│   │   ├── SettingsPanel.jsx
│   │   ├── Confetti.jsx
│   │   └── Toast.jsx
│   ├── utils/
│   │   ├── calculator.js
│   │   ├── converter.js
│   │   └── history.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## 🎨 Customization

### Change Default Theme
Edit `src/App.jsx`:
```javascript
const [theme, setTheme] = useState('dark'); // 'dark' or 'light'
const [colorTheme, setColorTheme] = useState('default'); // 'blue', 'green', 'purple', 'pink', 'ocean', 'orange'
```

### Add New Currency
Edit `src/components/CurrencyConverter.jsx` and add to the `currencies` array.


---
