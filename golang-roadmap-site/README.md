# 🚀 30-Day Golang Learning Roadmap

An interactive, personal roadmap site to track your journey to becoming a job-ready Go developer in 30 days!

## ✨ Features

- **Personal Progress Tracker** - Your progress saved in browser (localStorage)
- **Zero Setup** - No account, no login, no name required
- **4 Weeks of Structured Learning** - From basics to production-ready code
- **30 Daily Tasks** - Each day includes specific learning goals
- **Interactive Day Cards** - Click to expand details and mark as complete
- **Proof of Work** - Each day has a practical project or task to complete
- **Beautiful UI** - Modern, responsive design with Go's official color scheme
- **Mobile Friendly** - Works great on all devices
- **Privacy First** - No tracking, completely anonymous

## 🎯 Learning Path

### Week 1: Go Foundations (Dec 3–9)
- Setup, syntax, data structures, structs, interfaces, error handling
- **Mini Project**: CLI Contact Manager

### Week 2: Intermediate Go + Concurrency (Dec 10–16)
- Packages, file handling, JSON, goroutines, channels
- **Mini Project**: Concurrent Web Crawler

### Week 3: Advanced Go + Real Applications (Dec 17–23)
- Generics, testing, HTTP, REST APIs, database integration
- **Mini Project**: Full CRUD REST API with DB

### Week 4: Production Go & Cloud (Dec 24–Jan 3)
- Clean architecture, logging, microservices, Docker, deployment
- **Final Project**: Production-grade application of your choice

## 🛠️ Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Custom styling with modern features

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## 📖 How to Use

### It's Super Simple!

1. **Browse the Roadmap** - Scroll through 4 weeks of content
2. **Expand Days** - Click any day card to see detailed tasks
3. **Mark Complete** - Click the circle (○) to mark days done (✓)
4. **Track Progress** - Watch your progress bar grow!

### Auto-Save
- Progress automatically saved in browser
- No account or login needed
- Data persists forever (until you clear browser data)
- Works completely offline
- 100% anonymous

## 🎨 Features Detail

- **Day Cards**: Click to expand/collapse task details
- **Completion Tracking**: Mark days as done with visual feedback (green)
- **Review Days**: Special highlighting for weekly review days (yellow)
- **Progress Persistence**: All progress saved in browser localStorage
- **Zero Configuration**: Open and start - no setup needed
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Smooth Animations**: Polished transitions and interactions

## 📝 Customization

### Content
You can customize the roadmap content by editing:
- `src/data/roadmapData.js` - All roadmap content and structure

### Styling
Modify styling by editing:
- `src/App.css` - Main app styles
- `src/components/WeekSection.css` - Week section styles
- `src/components/DayCard.css` - Individual day card styles

### Storage
Data is stored in localStorage with just one key:
- `roadmap-completed-days` - Array of completed day numbers (e.g., `[1, 2, 5, 7]`)

## 🤝 Contributing

Feel free to fork this project and customize it for your own learning journey!

## 📄 License

MIT License - feel free to use this for your own learning!

## 🌟 Tips for Success

1. **Stay Consistent** - Try to complete at least one day's tasks daily
2. **Build Projects** - The Proof of Work tasks are crucial for retention
3. **Mark Progress** - Only mark days complete after finishing all tasks
4. **Join Communities** - Share your progress on Twitter/LinkedIn
5. **Ask Questions** - Use Go forums, Discord, or Reddit when stuck
6. **Review Regularly** - The weekly review days help solidify knowledge
7. **Backup Progress** - Optionally backup your localStorage data (see USER-GUIDE.md)

## 🔗 Resources

- [Official Go Documentation](https://go.dev/doc/)
- [Go by Example](https://gobyexample.com/)
- [Effective Go](https://go.dev/doc/effective_go)
- [Go Blog](https://go.dev/blog/)

---

**Happy Learning! 🎉**

Transform into a Go developer in 30 days!
