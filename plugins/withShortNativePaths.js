const { withGradleProperties } = require('expo/config-plugins');

// Read by Expo's Gradle plugin, which otherwise raises CMake's limit to 1024.
const PROPERTY = 'expo.android.cmakeObjectPathMax';
const MAX_PATH_LENGTH = '240';

/**
 * Makes CMake shorten long object file names. Without this, Android builds on Windows fail
 * with "Filename longer than 260 characters".
 */
const withShortNativePaths = config =>
  withGradleProperties(config, gradleConfig => {
    gradleConfig.modResults = [
      ...gradleConfig.modResults.filter(item => item.key !== PROPERTY),
      { type: 'property', key: PROPERTY, value: MAX_PATH_LENGTH }
    ];
    return gradleConfig;
  });

module.exports = withShortNativePaths;
