const select = require('./select');

const API = 'https://api.qijieya.cn/meting/';

const track = (info) => {
	const id = info && info.id;
	if (id === undefined || id === null || id === '') return Promise.reject();

	const br = select.ENABLE_FLAC ? '2000' : '320';
	return Promise.resolve(
		`${API}?server=netease&type=url&id=${encodeURIComponent(id)}&br=${br}`
	);
};

const check = (info) => track(info);

module.exports = { check, track };
