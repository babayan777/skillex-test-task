module.exports = {
  testEnvironment: "jsdom",
  moduleNameMapper: {
    "\\.(scss|css)$": "identity-obj-proxy",
  },
  transform: {
    "^.+\\.jsx?$": "babel-jest",
  },
  transformIgnorePatterns: ["/node_modules/"],
};
