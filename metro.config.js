const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Reduce file watchers
config.watchFolders = [__dirname];
config.resolver.blockList = [
    /node_modules\/.*\/node_modules\/.*/,
];

module.exports = config;
