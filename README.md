# AncHR - Human Resources Management System

<div align="center">
  <img src="public/anchr-logo.png" alt="AncHR Logo" width="200"/>
  
  <p>A modern HR management system for user provisioning and deprovisioning, inspired by Workday's design.</p>
</div>

## 🎯 Overview

AncHR is a web-based HR management application that helps organizations manage employee accounts, permissions, and access to corporate and contact center applications. Built with modern web technologies, it provides an intuitive interface for HR administrators to handle user lifecycle management efficiently.

### Key Features

- 👥 **User Directory** - Browse, search, and filter all employees
- 📋 **User Profiles** - View and edit detailed employee information
- 🔐 **Access Management** - Control access to corporate applications
- 📞 **Contact Center Integration** - Manage contact center roles and permissions
- 📊 **Activity Tracking** - View audit logs of all changes
- 🎨 **Modern UI** - Clean, professional design inspired by Workday
- 📱 **Responsive** - Works on desktop and tablet devices

## 🚀 Getting Started

### Prerequisites

Before you begin, make sure you have the following installed on your computer:

1. **Node.js** (version 16 or higher)
   - Visit [nodejs.org](https://nodejs.org/)
   - Download and install the "LTS" version
   - To check if installed, open Terminal/Command Prompt and type: `node --version`

2. **Git** (for cloning the repository)
   - Visit [git-scm.com](https://git-scm.com/)
   - Download and install for your operating system
   - To check if installed, type: `git --version`

### Installation Steps

1. **Clone the Repository**
   
   Open Terminal (Mac/Linux) or Command Prompt (Windows) and run:
   ```bash
   git clone https://github.com/peter-stoesz/AncHR.git
   cd AncHR
   ```

2. **Install Dependencies**
   
   Run this command to install all required packages:
   ```bash
   npm install
   ```
   
   This may take a few minutes. You'll see a progress bar as packages download.

3. **Start the Application**
   
   Run this command to start the development server:
   ```bash
   npm run dev
   ```
   
   You should see output like:
   ```
   VITE v5.4.20  ready in 291 ms
   
   ➜  Local:   http://localhost:5173/
   ➜  Network: use --host to expose
   ```

4. **Open in Browser**
   
   Open your web browser and go to: http://localhost:5173/
   
   The application should now be running! 🎉

### Stopping the Application

To stop the application, press `Ctrl + C` (or `Cmd + C` on Mac) in the Terminal/Command Prompt.

## 📖 Using the Application

### User Directory

- The home page shows a list of all employees
- Use the search bar to find specific users by name, email, or employee ID
- Click the "Filter" button to show only active, inactive, or suspended users
- Click column headers to sort the table
- Click on any user row to view their detailed profile

### User Profile

- View complete user information including division, team, and role
- Click "Edit" to modify user details
- Toggle corporate application access on/off
- View contact center access and permissions
- Check the activity log to see recent changes
- Use "Deactivate User" to disable an account

### Adding Users

- Click the floating "+" button in the bottom right of the User Directory
- Fill in the required information
- Assign appropriate permissions and application access

## 🛠️ Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Routing**: React Router

## 📁 Project Structure

```
anchr-hr-system/
├── public/              # Static assets (logo, etc.)
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/          # Main application pages
│   ├── data/           # Mock data for demonstration
│   ├── types/          # TypeScript type definitions
│   └── styles/         # CSS files
├── package.json        # Project dependencies
└── README.md          # This file
```

## 🤔 Troubleshooting

### Common Issues

1. **"command not found: npm"**
   - You need to install Node.js first (see Prerequisites above)

2. **"Port 5173 is already in use"**
   - Another application is using the port
   - Either close that application or run: `npm run dev -- --port 3000`

3. **Application not loading**
   - Clear your browser cache
   - Make sure you're using a modern browser (Chrome, Firefox, Safari, Edge)

4. **Changes not appearing**
   - The development server should auto-refresh
   - If not, try refreshing your browser manually (F5 or Cmd+R)

## 📝 Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check
```

## 🤝 Contributing

This is a demonstration project. Feel free to fork and modify for your own use!

## 📄 License

This project is open source and available for educational and commercial use.

---

<div align="center">
  Built with ❤️ using React and TypeScript
</div>