# McDonald's Drive-Thru Voice Agent & Analytics Dashboard

A complete drive-thru voice agent system powered by LiveKit with real-time analytics, conversation tracking, and order management capabilities.

## 🌟 Overview

This project provides a production-ready voice agent system for McDonald's drive-thrus, featuring:

- 🤖 **Intelligent Voice Agent**: LiveKit-powered conversational AI that handles customer orders
- 📊 **Analytics Dashboard**: Real-time metrics, sentiment analysis, and business intelligence
- 💾 **Data Pipeline**: Comprehensive conversation tracking and order management
- 🔍 **Quality Monitoring**: Automatic conversation analysis, sentiment scoring, and performance metrics

## ✨ Features

### Voice Agent
- Natural language order processing
- Multi-item ordering support
- Real-time conversation analysis
- Automatic transcript generation
- Graceful error handling and recovery

### Analytics Dashboard
- 📈 Real-time metrics (conversations, success rates, revenue)
- 📊 Interactive charts and visualizations
- 💬 Conversation transcripts and summaries
- 😊 Customer sentiment analysis
- 🛒 Order tracking and popular items analysis
- 📱 Responsive design (mobile, tablet, desktop)

### Data Pipeline
- Automatic conversation data extraction
- Order success rate tracking
- Customer sentiment analysis
- Conversation duration and quality metrics
- Business intelligence data aggregation

## 🏗️ Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  Voice Agent    │────▶│   Data Pipeline  │────▶│   PostgreSQL    │
│  (LiveKit)      │     │  (FastAPI)       │     │   Database      │
└─────────────────┘     └──────────────────┘     └─────────────────┘
                                │
                                ▼
                       ┌──────────────────┐
                       │   Dashboard      │
                       │   (Next.js)      │
                       └──────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Python 3.12+
- Node.js 18+
- `uv` package manager ([Installation guide](https://docs.astral.sh/uv/))
- OpenAI API key

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/mcdonalds-drive-thru-agent.git
cd mcdonalds-drive-thru-agent
```

### 2. Set Up the Backend

```bash
# Navigate to agent directory
cd agent

# Install dependencies
uv pip install -e .

# Configure environment variables
echo "OPENAI_API_KEY=your_openai_api_key_here" > .env
echo "DATABASE_URL=postgresql://user:password@localhost/drive_thru" >> .env

# Initialize the database
python scripts/init_database.py
```

### 3. Set Up the Dashboard

```bash
# Navigate to dashboard directory
cd ../dashboard

# Install dependencies
npm install

# Configure environment variables
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" > .env.local
```

### 4. Run the Services

#### Start the API Server (Terminal 1)
```bash
cd agent
uv run python -m drive_thru.api
```

#### Start the Voice Agent (Terminal 2)
```bash
cd agent
uv run python -m drive_thru.agent console
```

#### Start the Dashboard (Terminal 3)
```bash
cd dashboard
npm run dev
```

Visit `http://localhost:3000` to view the dashboard.

## 📁 Project Structure

```
.
├── agent/                    # Backend agent and API
│   ├── drive_thru/          # Core application
│   │   ├── agent.py         # LiveKit voice agent
│   │   ├── api.py           # FastAPI endpoints
│   │   ├── database.py      # Database models
│   │   ├── data_pipeline.py # Data processing
│   │   └── ...
│   ├── tests/               # Test suite
│   └── scripts/             # Utility scripts
├── dashboard/               # Next.js frontend
│   ├── src/
│   │   ├── app/            # Pages
│   │   ├── components/     # UI components
│   │   └── lib/            # Utilities
│   └── public/             # Static assets
└── README.md
```

## 🧪 Testing

Run the test suite:

```bash
cd agent
python -m pytest tests/
```

The suite includes tests for:
- Agent integration
- API endpoints
- Conversation analysis
- Data pipeline
- Complete flow scenarios

## 📊 API Endpoints

The FastAPI backend provides the following endpoints:

- `GET /health` - Health check
- `GET /conversations` - List all conversations
- `GET /orders` - List all orders
- `GET /metrics/summary` - Overall metrics
- `GET /metrics/daily` - Daily metrics
- `GET /dashboard/data` - Dashboard aggregated data
- `GET /items/popular` - Popular items analysis

## 🎨 Tech Stack

### Backend
- **Python 3.12** - Core language
- **LiveKit Agents** - Voice agent framework
- **FastAPI** - Web framework
- **SQLAlchemy** - ORM
- **PostgreSQL** - Database
- **OpenAI** - LLM services

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Recharts** - Data visualization
- **SWR** - Data fetching

## 🔧 Configuration

### Environment Variables

**Agent** (`.env`):
```bash
OPENAI_API_KEY=sk-...
DATABASE_URL=postgresql://user:pass@localhost/db
```

**Dashboard** (`.env.local`):
```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 📖 Documentation

- [Agent API Documentation](agent/docs/API.md)
- [Deployment Guide](agent/docs/DEPLOYMENT.md)

## 🚢 Deployment

For production deployment:

1. Set up PostgreSQL database
2. Configure environment variables
3. Deploy the FastAPI backend (consider using Docker)
4. Deploy the Next.js dashboard (Vercel recommended)
5. Configure LiveKit cloud instance

See [DEPLOYMENT.md](agent/docs/DEPLOYMENT.md) for detailed instructions.

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

## 📝 License

MIT License - See LICENSE file for details

## 🙏 Acknowledgments

- [LiveKit](https://livekit.io/) for the amazing agent framework
- [OpenAI](https://openai.com/) for language model APIs
- [Next.js](https://nextjs.org/) for the web framework

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

Built with ❤️ for better drive-thru experiences
