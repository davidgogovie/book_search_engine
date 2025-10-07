// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

// const blacklist = require('metro-config/src/defaults/blacklist');
// const blacklist = require('metro-config/src/defaults/exclusionList');
// module.exports = {
//     resolver: {
//       blacklistRE: blacklist([
//         /\/nodejs-assets\/.*/,
//         /\/android\/.*/,
//         /\/ios\/.*/,
//       ])
//     },
// };

module.exports = getDefaultConfig(__dirname);
