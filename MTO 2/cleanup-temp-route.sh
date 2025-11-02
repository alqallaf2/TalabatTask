#!/bin/bash
echo "Cleaning up temporary Metro cache fix files..."

if [ -d "app/item" ]; then
  rm -rf app/item
  echo "✓ Removed app/item directory"
else
  echo "✓ app/item directory already removed"
fi

# Clear cache again
rm -rf .expo .expo-shared node_modules/.cache 2>/dev/null
echo "✓ Cache cleared"

echo ""
echo "Cleanup complete! You can now restart Metro with: npx expo start --clear"
