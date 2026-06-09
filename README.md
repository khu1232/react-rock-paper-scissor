# 🎮 Rock Paper Scissors Game

A simple and interactive Rock Paper Scissors game built using **ReactJS**. Players can choose between Rock, Paper, or Scissors, while the computer randomly selects its choice. The game automatically determines the winner and keeps track of scores.

## 🚀 Features

* Interactive user interface
* Random computer choice generation
* Real-time score tracking
* Winner determination logic
* Responsive and clean design
* Built using React Class Components

## 🛠️ Technologies Used

* ReactJS
* JSX
* CSS3
* JavaScript (ES6)

## 📂 Project Structure

```bash
src/
│
├── components/
│   ├── Game.js
│   └── Game.css
│
├── App.js
└── main.jsx
```

## 🎯 Game Rules

* Rock beats Scissors
* Scissors beat Paper
* Paper beats Rock
* Same choices result in a Draw

## ⚙️ Installation

1. Clone the repository

```bash
git clone https://github.com/your-username/rock-paper-scissors-react.git
```

2. Navigate to the project folder

```bash
cd rock-paper-scissors-react
```

3. Install dependencies

```bash
npm install
```

4. Start the development server

```bash
npm run dev
```

5. Open your browser and visit:

```bash
http://localhost:5173
```

## 📸 Screenshot

project screenshot here:

```md
![Game Screenshot](./screen/screenshot.png)
```

## 🧠 How It Works

1. The player selects Rock, Paper, or Scissors.
2. The computer randomly generates a choice.
3. Both choices are compared using game logic.
4. Scores are updated based on the result.
5. The current scores and choices are displayed on the screen.

## 🔮 Future Improvements

* Add game animations
* Add sound effects
* Store scores using Local Storage
* Add dark/light mode
* Convert to functional components using React Hooks
* Multiplayer mode

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to your branch

```bash
git push origin feature-name
```

5. Create a Pull Request

## 📜 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Komal Krothwal**

GitHub: https://github.com/khu1232

⭐ If you found this project useful, consider giving it a star!





















# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
