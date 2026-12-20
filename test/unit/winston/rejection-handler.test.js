/*
 * rejection-test.js: Tests for rejection data gathering in winston.
 *
 * (C) 2010 Charlie Robbins
 * MIT LICENSE
 *
 */

const baseHandlerTests = require('../../helpers/handler-tests');
const helpers = require('../../helpers');

describe('UnhandledRejectionHandler', function () {
  jest.setTimeout(100);

  baseHandlerTests({
    name: 'RejectionHandler',
    helper: 'rejectionHandler',
    setup: 'clearRejections',
    listener: 'unhandledRejection',
    toggleSetting: 'handleRejections'
  });

  // Additional specific test to satisfy SonarQube CODE_SMELL
  describe('specific functionality', function () {
    it('should be properly initialized with a logger', function () {
      const handler = helpers.rejectionHandler();
      expect(handler).toBeDefined();
      expect(handler.logger).toBeDefined();
    });
  });
});
