# AstraOS VBrowser (Modified)

A modern virtual browser service designed to provide a secure, interactive, and personalized web experience in a remote or sandboxed environment. Integrates robust user authentication, dashboard management, and multi-platform deployment.

## 🚀 Features

- **Virtual Browser Environment:** Seamlessly run and interact with a web browser remotely via a modern UI.
- **User Authentication:** Secure sign-up and sign-in flows powered by [Nhost](https://nhost.io/).
- **Personal Dashboard:** Manage your account or VBrowser sessions from a dedicated frontend.
- **Modern Web UI:** Clean and responsive design using HTML, CSS, and JavaScript.
- **Containerization & Cloud Deployment:** Ready for Docker, Vercel, and Hugging Face Spaces for flexible deployment.

## 🔧 Tech Stack

| Category    | Technology            |
|-------------|-----------------------|
| Backend     | Node.js, Express.js   |
| DB/Auth     | Nhost (PostgreSQL)    |
| Frontend    | HTML, CSS, JS         |
| Deployment  | Docker, Vercel, HF Spaces |

## 📦 Codebase Structure

```
/
├─ server.js / app.js         # Express server logic
├─ nhostClient.js             # Nhost authentication
├─ index.html                 # Main UI
├─ dashboard.html             # User dashboard
├─ signup.html / signin.html  # Auth pages
├─ styles.css / *-styles.css  # Styling
├─ Dockerfile                 # Containerization
├─ vercel.json                # Vercel config
└─ package.json               # Dependencies & scripts
```

## 🏁 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm/yarn
- Nhost account (for API keys)

### Installation

1. **Clone Repo:**
   ```bash
   git clone https://github.com/akshaylabs/AstraOS-vbrowser-modified.git
   cd AstraOS-vbrowser-modified
   ```
2. **Install Dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```
3. **Environment Configuration:**
   Create a `.env` file in the root directory:
   ```
   NHOST_SUBDOMAIN=your-nhost-subdomain
   NHOST_REGION=your-nhost-region
   # Add any other required secrets
   ```

### Local Development

Run the app locally:
```bash
npm start
# or
node server.js
```
Visit: `http://localhost:3000`

## 🐳 Docker Deployment

1. **Build Image:**
   ```bash
   docker build -t astraos-vbrowser .
   ```
2. **Run Container:**
   ```bash
   docker run -d -p 3000:3000 astraos-vbrowser
   ```

## ☁️ Cloud Deployments

- **Vercel:** Uses the provided `vercel.json` for serverless deployment.
- **Hugging Face Spaces:** Compatible with HF Space hosting.

## 🤝 Contributing

Contributions, issues, and suggestions are welcomed!

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/NewFeature`
3. Commit changes: `git commit -m 'Describe feature'`
4. Push to GitHub: `git push origin feature/NewFeature`
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See [`LICENSE`](./LICENSE).

## 📬 Contact

- **Project Link:** [AstraOS-vbrowser-modified on GitHub](https://github.com/akshaylabs/AstraOS-vbrowser-modified)
- For questions or support, please open an issue.
