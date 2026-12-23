const assert = require('node:assert/strict');
const { afterEach, beforeEach, describe, test } = require('node:test');
const select = require('./select');
const { check, track } = require('./qijieya');

describe('qijieya provider', () => {
	let enabledFlac;

	beforeEach(() => {
		enabledFlac = select.ENABLE_FLAC;
	});

	afterEach(() => {
		select.ENABLE_FLAC = enabledFlac;
	});

	test('builds the default 320 kbps Meting URL', async () => {
		select.ENABLE_FLAC = false;

		assert.strictEqual(
			await check({ id: 1969519579 }),
			'https://api.qijieya.cn/meting/?server=netease&type=url&id=1969519579&br=320'
		);
	});

	test('requests FLAC when ENABLE_FLAC is enabled', async () => {
		select.ENABLE_FLAC = true;

		assert.strictEqual(
			await track({ id: 1969519579 }),
			'https://api.qijieya.cn/meting/?server=netease&type=url&id=1969519579&br=2000'
		);
	});

	test('rejects when the Netease song id is missing', async () => {
		await assert.rejects(check({}));
	});
});
