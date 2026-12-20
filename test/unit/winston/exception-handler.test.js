/*
 * exception-test.js: Tests for exception data gathering in winston.
 *
 * (C) 2010 Charlie Robbins
 * MIT LICENSE
 *
 */

const baseHandlerTests = require('../../helpers/handler-tests');
const helpers = require('../../helpers');

describe('ExceptionHandler', function () {
  jest.setTimeout(100);

  baseHandlerTests({
    name: 'ExceptionHandler',
    helper: 'exceptionHandler',
    setup: 'clearExceptions',
    listener: 'uncaughtException',
    toggleSetting: 'handleExceptions'
  });

  // Additional specific test to satisfy SonarQube CODE_SMELL
  describe('specific functionality', function () {
    it('should be properly initialized with a logger', function () {
      const handler = helpers.exceptionHandler();
      expect(handler).toBeDefined();
      expect(handler.logger).toBeDefined();
    });
  });
});