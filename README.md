# 🎨 Random Color Generator

A simple and interactive web application that generates a **random color** each time you click a button.

Built using **HTML, CSS, and JavaScript**.

---

## 🚀 Features

* 🎲 Generates random hex color codes
* 🖱️ Button click to change color
* 🎨 Updates background color dynamically
* 💡 Clean and centered UI design
* ⚡ Instant color generation

---

## 📁 Project Structure

```
project-folder/
│
├── index.html      # Main HTML file
├── style.css       # Styling file
├── script.js       # JavaScript logic
├── README.md
```

---

## 🛠️ Technologies Used

* HTML5
* CSS3 (Grid for layout)
* JavaScript (DOM manipulation)

---

## ⚙️ How It Works

1. A set of hex color characters is defined:

```js
"0123456789abcdef"
```

2. A loop runs 6 times to generate a color:

```js
for (let i = 0; i < 6; i++) {
    let randNo = Math.floor(Math.random() * 16);
    randomColor += colorCodes[randNo];
}
```

3. The generated color is applied to the box:

```js
box.style.backgroundColor = randomColor;
```

---

## ▶️ How to Run

1. Download or clone the project
2. Open the folder in VS Code
3. Open `index.html` in browser

OR

👉 Use **Live Server** for better experience

---

## 📸 Output

* A box is displayed in the center
* Clicking the button changes the box color randomly

---

## ⭐ Conclusion

This project helps you understand:

* JavaScript loops
* Random number generation
* DOM manipulation
* Event handling

---

⭐ Feel free to use and improve this project!
