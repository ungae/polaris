// Tailwind configuration test
// Checks for custom animations and tier colors

const config = require('../tailwind.config.js');

describe('Tailwind custom configuration', () => {
  test('includes custom animations', () => {
    const animations = (config.theme && config.theme.extend && config.theme.extend.animation) || {};
    const required = ['pulse', 'spin', 'glow', 'shimmer'];
    required.forEach((name) => {
      expect(animations).toHaveProperty(name);
    });
  });

  test('includes tier colors', () => {
    const colors = (config.theme && config.theme.extend && config.theme.extend.colors) || {};
    const requiredColors = ['comet', 'nebula', 'supernova', 'oracle'];
    requiredColors.forEach((c) => {
      expect(colors).toHaveProperty(c);
    });
  });
});
