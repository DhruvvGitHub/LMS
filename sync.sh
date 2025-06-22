#!/bin/bash

# Step 1: Add and commit changes
echo "🔁 Committing changes to 'first' branch..."
git add .
git commit -m "${1:-Auto commit}"
git push origin first

# Step 2: Switch to main and pull latest
echo "🔀 Switching to main branch..."
git switch main
git pull origin main

# Step 3: Merge first into main
echo "🔗 Merging 'first' into 'main'..."
git merge first
git push origin main

# Step 4: Switch back to first
echo "↩️ Switching back to 'first' branch..."
git switch first

echo "✅ Done!"