# !/bin/sh

# Install CocoaPods using Homebrew.
brew install cocoapods
brew install node
brew install yarn

echo $PATH
which node
yarn
# Install dependencies you manage with CocoaPods.
pod install --repo-update
