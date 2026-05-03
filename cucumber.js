module.exports = {
  default: {
    require:       ['src/support/*.ts', 'src/steps/*.ts'],
    requireModule: ['ts-node/register', 'tsconfig-paths/register'],
    paths:         ['src/features/**/*.feature'],
    format: [
      'progress-bar',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json',
    ],
    parallel: 1,
  },
};
