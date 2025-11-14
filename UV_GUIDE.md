# UV Package Manager - Quick Reference

This project uses **UV** as the package manager for fast, reliable Python dependency management.

## 🚀 Running the Application

### Start Development Server
```bash
uv run uvicorn app.main:app --reload --port 8000
```

### Start Production Server
```bash
uv run uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## 📦 Managing Dependencies

### Add a New Package
```bash
uv add <package-name>
```

### Add Development Package
```bash
uv add --dev <package-name>
```

### Install All Dependencies
```bash
uv sync
```

### Update Dependencies
```bash
uv lock --upgrade
```

## 🧪 Testing

### Run Authentication Tests
```bash
./test_auth_fix.sh
```

### Run Unit Tests (if you add them)
```bash
uv run pytest
```

### Run with Coverage
```bash
uv run pytest --cov=app
```

## 🔧 Common Commands

### Check Python Version
```bash
uv python --version
```

### List Installed Packages
```bash
uv pip list
```

### Create Virtual Environment
```bash
uv venv
```

### Activate Virtual Environment
```bash
source .venv/bin/activate  # macOS/Linux
```

## 📝 Current Dependencies

The project uses these main packages (from `pyproject.toml`):
- **fastapi** - Web framework
- **uvicorn** - ASGI server
- **motor** - Async MongoDB driver
- **pymongo** - MongoDB driver
- **python-jose** - JWT tokens
- **bcrypt** - Password hashing
- **python-multipart** - File uploads
- **certifi** - SSL certificates

## 🐛 Troubleshooting

### Server Won't Start
```bash
# Kill existing process on port 8000
lsof -ti:8000 | xargs kill -9

# Then restart
uv run uvicorn app.main:app --reload --port 8000
```

### Import Errors
```bash
# Resync dependencies
uv sync

# Or reinstall all packages
rm -rf .venv
uv sync
```

### Database Connection Issues
Check `.env` file has correct MongoDB URI:
```bash
cat .env | grep MONGO_URI
```

## 🎯 API Documentation

Once server is running:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **Health Check**: http://localhost:8000/health

## 📊 Project Structure

```
fastapi-backend/
├── app/
│   ├── main.py              # FastAPI app (uses uv to run)
│   ├── routers/             # Modular API routes
│   │   ├── auth.py          # /auth/* endpoints
│   │   ├── onboarding.py    # /onboarding/* endpoints
│   │   └── parking.py       # /parking/* endpoints
│   └── database/
│       └── handlers.py      # Database access layer
├── pyproject.toml           # UV dependencies config
├── uv.lock                  # Locked dependency versions
└── .env                     # Environment variables
```

## 💡 Tips

1. **Always use `uv run`** instead of direct python/uvicorn commands
2. **Add packages with `uv add`** not pip install
3. **Check `uv.lock`** for exact dependency versions
4. **Keep `.venv/` in `.gitignore`**

## 🔗 Useful Links

- UV Documentation: https://github.com/astral-sh/uv
- FastAPI Docs: https://fastapi.tiangolo.com
- MongoDB Docs: https://www.mongodb.com/docs

---

**Version:** 2.0.0  
**Last Updated:** November 2025
