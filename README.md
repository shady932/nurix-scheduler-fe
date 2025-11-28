# Basic React SPA Dashboard

A simple React single-page application (SPA) with three sections:

- **Metrics**
- **DLQ (Dead Letter Queue)**
- **Logs**

The app polls APIs every 5 seconds, displays data in structured tables, and includes quality-of-life improvements such as memoized rendering, scrollable wide tables, and non-flashing updates.

---

## 🚀 Features

### ✅ Metrics
Displays key/value metrics in a clean layout.

### ✅ DLQ
Table view showing:
- Job ID  
- Status  
- Owner ID  
- Result  
- Created At (epoch → UTC conversion)  

### ✅ Logs
Shows structured log entries with:
- Owner type  
- Owner ID  
- Level  
- Message  
- Meta  
- Timestamp in UTC  

---

## 🛠️ Installation

### 1. Clone the repo
```bash
git clone <your-repo-url>
cd basic-react-spa
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm start
```

---

## 📂 Folder Structure

```
src/
  components/
  views/
  hooks/
  services/
  styles.css
  App.jsx
  index.jsx
```

---

## 🔌 API Configuration

Update `src/services/api.js`:

```js
const AUTH_HEADERS = {
  "x-user-auth": "<your-token>",
  "Content-Type": "application/json"
};
```

---

## 🧠 Avoiding Flashing on Poll
Uses:
- JSON diffing before updating state  
- Memoized table rows  
- No loading spinner during background polling  

---

## 🎨 UI Enhancements
- Sticky navbar  
- Top scrollbar for wide tables  
- Wrapped text columns  
- Large working area  

---

## 📦 Build for production
```bash
npm run build
```

---

## 📜 License
MIT License.

Saswata Haldar