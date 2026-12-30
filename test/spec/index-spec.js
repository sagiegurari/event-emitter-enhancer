'use strict';

let assert;
const EventEmitterEnhancer = require('../../');

describe('Index Tests', function () {
    before(async function () {
        ({
            assert
        } = await import('chai'));
    });

    it('EventEmitter setup', function () {
        assert.isFunction(EventEmitterEnhancer.extend);
        assert.isFunction(EventEmitterEnhancer.modify);

        const EventEmitter = require('events').EventEmitter;
        const EnhancedEventEmitter = EventEmitterEnhancer.extend(EventEmitter);
        const emitter = new EnhancedEventEmitter();

        assert.isFunction(emitter.else);
        assert.isFunction(EventEmitterEnhancer.modify);
        assert.isFunction(EventEmitterEnhancer.extend);
    });

    it('supports removing a listener from the default enhanced emitter', function () {
        const emitter = new EventEmitterEnhancer.EnhancedEventEmitter();
        let calls = 0;
        const remove = emitter.on('event', function () {
            calls++;
        });

        emitter.emit('event');
        remove();
        emitter.emit('event');
        assert.strictEqual(calls, 1);
    });

    it('declares supported Node and internal dependency versions', function () {
        const metadata = require('../../package.json');

        assert.strictEqual(metadata.engines.node, '^20.19.0 || ^22.13.0 || >=24');
        assert.strictEqual(metadata.dependencies['funcs-js'], '^2.0.0 || ^3.0.0');
        assert.strictEqual(metadata.dependencies['node-later'], '^2.0.0 || ^3.0.0');
    });
});
