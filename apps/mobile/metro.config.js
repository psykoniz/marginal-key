const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

// Chemins absolus (évite le bug Windows c:\C:\... côté Metro config)
const projectRoot = path.resolve(__dirname);
const workspaceRoot = path.resolve(__dirname, '../..');

const config = getDefaultConfig(projectRoot);

// Monorepo : surveille tout le workspace
config.watchFolders = [workspaceRoot];

// Résolution des node_modules du monorepo
config.resolver.nodeModulesPaths = [
    path.resolve(projectRoot, 'node_modules'),
    path.resolve(workspaceRoot, 'node_modules'),
];

// Résolution explicite du package partagé
config.resolver.extraNodeModules = {
    '@marginal/shared': path.resolve(workspaceRoot, 'packages/shared'),
};

// Garde-fou : erreur visible si un module est manquant (pas de compilation silencieuse)
config.resolver.unstable_enablePackageExports = true;

// Note : le bug Windows dans Expo CLI (withMetroMultiPlatform.js) est corrigé
// par scripts/fix-expo-windows-path.js (exécuté automatiquement via postinstall)

module.exports = config;
