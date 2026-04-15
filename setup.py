#!/usr/bin/env python3
"""
SkillBridge — One-click setup script
Run: python setup.py
"""
import os, sys, subprocess, shutil

def run(cmd, cwd=None):
    print(f"  $ {cmd}")
    result = subprocess.run(cmd, shell=True, cwd=cwd)
    if result.returncode != 0:
        print(f"  ⚠️  Command failed (non-fatal): {cmd}")

def main():
    print("\n" + "="*55)
    print("  SkillBridge — Setup")
    print("="*55 + "\n")

    root    = os.path.dirname(os.path.abspath(__file__))
    backend = os.path.join(root, "backend")
    frontend= os.path.join(root, "frontend")

    # Check Python
    print("[1/4] Checking Python version...")
    if sys.version_info < (3, 8):
        print("  ❌ Python 3.8+ required")
        sys.exit(1)
    print(f"  ✓ Python {sys.version_info.major}.{sys.version_info.minor}")

    # Check Node
    print("\n[2/4] Checking Node.js...")
    if shutil.which("node"):
        print("  ✓ Node.js found")
    else:
        print("  ⚠️  Node.js not found. Install from https://nodejs.org/")
        print("      Backend will still work without Node.")

    # Backend deps
    print("\n[3/4] Installing backend dependencies...")
    venv_py = os.path.join(backend, "venv", "Scripts", "python") if os.name == "nt" else os.path.join(backend, "venv", "bin", "python")
    if not os.path.exists(venv_py):
        run(f'python -m venv venv', cwd=backend)
    run(f'"{venv_py}" -m pip install -q -r requirements.txt', cwd=backend)

    # Create .env if missing
    env_path     = os.path.join(backend, ".env")
    env_ex_path  = os.path.join(backend, ".env.example")
    if not os.path.exists(env_path) and os.path.exists(env_ex_path):
        shutil.copy(env_ex_path, env_path)
        print("  ✓ Created .env from .env.example — add your API keys!")

    # Frontend deps
    print("\n[4/4] Installing frontend dependencies...")
    if shutil.which("npm"):
        run("npm install --silent", cwd=frontend)
        print("  ✓ Frontend packages installed")
    else:
        print("  ⚠️  npm not found — skipping frontend install")

    print("\n" + "="*55)
    print("  ✅ Setup complete!")
    print("="*55)
    print("""
Next steps:
  1. Edit backend/.env and add your API keys
     (App works without them — keys are optional)

  2. Start backend:
     cd backend
     venv\\Scripts\\activate    (Windows)
     source venv/bin/activate  (Mac/Linux)
     python app.py

  3. Start frontend (new terminal):
     cd frontend
     npm start

  4. Open: http://localhost:3000
""")

if __name__ == "__main__":
    main()
