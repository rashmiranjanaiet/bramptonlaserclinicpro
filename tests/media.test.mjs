import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import sharp from 'sharp';
import { preferCompact } from '../src/utils/network.js';

test('data saving, slow links and unknown speeds use compact media', () => {
    assert.equal(preferCompact({ saveData: true, downlink: 20 }), true);
    assert.equal(preferCompact({ effectiveType: '3g', downlink: 8 }), true);
    assert.equal(preferCompact({ downlink: 5 }), true);
    assert.equal(preferCompact(), true);
    assert.equal(preferCompact({ downlink: 10 }), false);
});

test('entry script throughput informs media selection without a probe', () => {
    const entry = { transferSize: 64000, encodedBodySize: 63700, responseStart: 20, responseEnd: 220 };
    assert.equal(preferCompact({ downlink: 10 }, entry), true);
    assert.equal(preferCompact(undefined, { ...entry, responseEnd: 60 }), false);
    assert.equal(preferCompact({ downlink: 10 }, { ...entry, transferSize: 0 }), false);
});

test('every compact file has a full version with matching image dimensions', async () => {
    const files = readdirSync('src/media-lite', { recursive: true }).filter(path => /\.(webp|mp4)$/.test(path));
    assert.ok(files.length);
    for (const file of files) {
        const normal = 'public/' + file;
        assert.ok(existsSync(normal), normal);
        if (!file.endsWith('.webp')) continue;
        const a = await sharp(normal).metadata();
        const b = await sharp('src/media-lite/' + file).metadata();
        assert.deepEqual([b.width, b.height, b.hasAlpha], [a.width, a.height, a.hasAlpha], file);
    }
});

test('local media paths, published documents and study galleries resolve', () => {
    const check = path => assert.ok(existsSync('public' + path), path);
    for (const file of ['../index.html', ...readdirSync('src', { recursive: true })]) {
        if (!/\.(jsx?|scss|html|json)$/.test(file)) continue;
        const source = readFileSync('src/' + file, 'utf8');
        for (const [, path] of source.matchAll(/['"](\/[\w./-]+\.(?:webp|png|jpe?g|gif|mp[34]|pdf|woff2|ttf|svg))['"]/g)) check(path);
    }
    const topics = JSON.parse(readFileSync('src/config/clinicalStudies.json', 'utf8'));
    for (const topic of topics) {
        for (const item of topic.items) check('/clinical-studies/pdf/' + item.file);
        for (const group of topic.groups || []) {
            for (const file of group.files) check('/clinical-studies/photos/' + file);
        }
    }
});
