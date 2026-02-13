#!/bin/bash

# ============================================
# Valentine Story Game - Setup Script
# ============================================

echo "╔════════════════════════════════════════╗"
echo "║   💕 Valentine Story Game Setup 💕    ║"
echo "╚════════════════════════════════════════╝"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed!"
    exit 1
fi

echo "✅ npm found: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
echo ""
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Installation complete!"
    echo ""
    echo "╔════════════════════════════════════════╗"
    echo "║          Ready to Start! 🎉           ║"
    echo "╠════════════════════════════════════════╣"
    echo "║                                        ║"
    echo "║  To start the server, run:            ║"
    echo "║  npm start                             ║"
    echo "║                                        ║"
    echo "║  Then open in your browser:           ║"
    echo "║  http://localhost:3000                 ║"
    echo "║                                        ║"
    echo "║  To customize, read:                  ║"
    echo "║  CUSTOMIZATION_GUIDE.md               ║"
    echo "║                                        ║"
    echo "╚════════════════════════════════════════╝"
else
    echo ""
    echo "❌ Installation failed!"
    echo "Please check the error messages above."
    exit 1
fi
