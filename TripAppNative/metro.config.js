const fs = require('fs');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const projectRoot = __dirname;
const realProjectRoot = fs.realpathSync(projectRoot);

const watchFolders = [realProjectRoot];
if (realProjectRoot.toLowerCase() !== projectRoot.toLowerCase()) {
  watchFolders.push(projectRoot);
}

const config = {
  watchFolders,
};

module.exports = mergeConfig(getDefaultConfig(projectRoot), config);
