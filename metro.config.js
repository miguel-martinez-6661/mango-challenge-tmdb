const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const projectRoot = __dirname;
const defaultConfig = getDefaultConfig(projectRoot);
const defaultResolveRequest = defaultConfig.resolver.resolveRequest;

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {
  resolver: {
    resolveRequest: (context, moduleName, platform) => {
      const resolve = defaultResolveRequest ?? context.resolveRequest;

      if (moduleName.startsWith('@/')) {
        const aliasedPath = path.join(projectRoot, 'src', moduleName.slice(2));
        return resolve(context, aliasedPath, platform);
      }

      return resolve(context, moduleName, platform);
    },
  },
};

module.exports = mergeConfig(defaultConfig, config);
