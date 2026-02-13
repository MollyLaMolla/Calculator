# 🧮 Calculator

A fully interactive, feature‑rich calculator built with pure HTML, CSS, and JavaScript.  
Supports live result preview, number formatting, parentheses, history, keyboard input, and dynamic UI resizing.

---

## 🧠 Overview

This calculator goes far beyond basic operations.  
It includes intelligent input handling, automatic formatting with thousand separators, real‑time result preview, and a full calculation history that can be clicked to restore past expressions.

The interface dynamically adjusts its width as the expression grows, supports parentheses, decimals, deletion, and keyboard shortcuts — all without any backend.

---

## 🔥 Features

- ➕ **Basic operations**: `+`, `-`, `*`, `/`
- 🧮 **Advanced input**:
  - Parentheses `(` `)`
  - Decimal comma `,`
  - Negative numbers
- ✨ **Live result preview** while typing
- 🔢 **Automatic number formatting**:
  - Thousand separators  
  - Smart handling of decimals  
- 🧹 **Smart deletion** (`Canc`) and full reset (`C`)
- 🧾 **Calculation history**:
  - Stores past expressions  
  - Click to restore and re‑calculate  
- ⌨️ **Full keyboard support**:
  - Numbers  
  - Operators  
  - Enter = equals  
  - Escape = clear  
  - Backspace = delete  
  - H = toggle history  
- 📏 **Dynamic input resizing** based on expression length
- 🎧 **Button sound** for tactile feedback
- 📱 Fully responsive layout

---

## 🎮 How It Works

### **Input Handling**
The calculator tracks the last and pre‑last character to prevent invalid sequences:
- No double operators  
- No multiple decimal points  
- No closing parenthesis without an opening one  
- Automatic insertion of `*` when needed (e.g., `2(` becomes `2*(`)

### **Formatting System**
Numbers are formatted using:
- `slicer()` → groups digits  
- `numberPicker()` → separates numbers and symbols  
- `pointer()` → applies formatting  
- `pointTheNumber()` → final formatted output  
- `unPointTheNumber()` → removes formatting for evaluation  

### **Live Preview**
As long as the expression is valid and parentheses match:
- The calculator evaluates the expression using `eval()`  
- Rounds to 7 decimals  
- Displays the preview as `Result: ...`

### **History System**
Every confirmed calculation is stored:
- `calculationHistory.push()`  
- `resultsHistory.push()`  
- `createNewHistoryBox()` adds a clickable `<li>`  
- Clicking a history item rewrites the entire expression on screen  

### **Dynamic Width**
If the expression exceeds a character limit:
- Input expands horizontally  
- Scrolls automatically to the end  
- Resets when the expression becomes short again  

---

## 🛠️ Tech Stack

**Frontend Only:**
- HTML  
- CSS  
- JavaScript  
- jQuery (for DOM and animations)

No backend, no frameworks — everything runs client‑side.

---

## 👊 Installation

```text
# Clone the project
git clone https://github.com/MollyLaMolla/Calculator.git
cd Calculator

# Open the calculator
Open index.html in your browser
```
## 🌐 Live Demo
[Try it here](https://mollylamolla.github.io/Calculator/)

## 📄 License
This project is licensed under the ISC License.
