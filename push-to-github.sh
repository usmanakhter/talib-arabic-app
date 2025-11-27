#!/bin/bash

# GitHub Push Script for Arabic Learning App
# Run this script to push to your GitHub repository

echo "=========================================="
echo "Push to GitHub - Arabic Learning App"
echo "=========================================="
echo ""

# Check if we're in the right directory
if [ ! -f "README.md" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    exit 1
fi

echo "📦 Current repository status:"
git status --short
echo ""

# Get GitHub username
read -p "Enter your GitHub username [usmanakhter]: " GITHUB_USER
GITHUB_USER=${GITHUB_USER:-usmanakhter}

# Get repository name
read -p "Enter repository name [arabic-learning-app]: " REPO_NAME
REPO_NAME=${REPO_NAME:-arabic-learning-app}

# Confirm
echo ""
echo "Repository will be pushed to:"
echo "https://github.com/$GITHUB_USER/$REPO_NAME"
echo ""
read -p "Is this correct? (y/n): " CONFIRM

if [ "$CONFIRM" != "y" ] && [ "$CONFIRM" != "Y" ]; then
    echo "Cancelled."
    exit 0
fi

echo ""
echo "📌 Important: When prompted for password, use your GitHub Personal Access Token"
echo "   Get token from: https://github.com/settings/tokens"
echo ""
read -p "Press Enter when ready to continue..."

# Add remote
echo ""
echo "Adding GitHub remote..."
git remote remove origin 2>/dev/null  # Remove if exists
git remote add origin "https://github.com/$GITHUB_USER/$REPO_NAME.git"

if [ $? -eq 0 ]; then
    echo "✅ Remote added successfully"
else
    echo "❌ Failed to add remote"
    exit 1
fi

# Rename branch to main
echo ""
echo "Renaming branch to 'main'..."
git branch -M main

if [ $? -eq 0 ]; then
    echo "✅ Branch renamed to main"
else
    echo "❌ Failed to rename branch"
    exit 1
fi

# Push to GitHub
echo ""
echo "🚀 Pushing to GitHub..."
echo ""
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "=========================================="
    echo "✅ Successfully pushed to GitHub!"
    echo "=========================================="
    echo ""
    echo "View your repository at:"
    echo "https://github.com/$GITHUB_USER/$REPO_NAME"
    echo ""
    echo "Next steps:"
    echo "1. Visit your repository on GitHub"
    echo "2. Add a description and topics"
    echo "3. Star your own repo! ⭐"
    echo "4. Deploy the app (see README.md)"
    echo ""
else
    echo ""
    echo "=========================================="
    echo "❌ Push failed"
    echo "=========================================="
    echo ""
    echo "Common issues:"
    echo "1. Repository doesn't exist on GitHub"
    echo "   → Create it first at https://github.com/new"
    echo ""
    echo "2. Authentication failed"
    echo "   → Use Personal Access Token, not password"
    echo "   → Get token: https://github.com/settings/tokens"
    echo ""
    echo "3. Repository has existing content"
    echo "   → Run: git pull origin main --allow-unrelated-histories"
    echo "   → Then: git push -u origin main"
    echo ""
    exit 1
fi
