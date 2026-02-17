import * as assert from 'assert';
import * as vscode from 'vscode';
import * as path from 'path';
import { ComposerDetector } from '../ComposerDetector';

// Note: In real VS Code extension tests, we run in an actual VS Code instance.
suite('ComposerDetector Test Suite', () => {
    const detector = new ComposerDetector();

    test('Extracts PHP version correctly', () => {
        const composer = { require: { php: '8.3.0' } };
        // Accessing private method for simple unit test (casting to any)
        const version = (detector as any).extractPhpVersion(composer);
        assert.strictEqual(version, '8.3.0');
    });

    test('Extracts Symfony version correctly', () => {
        const composer = { require: { 'symfony/framework-bundle': '7.0.*' } };
        const version = (detector as any).extractSymfonyVersion(composer);
        assert.strictEqual(version, '7.0.*');
    });

    test('Fallback values work', () => {
        const composer = {};
        const phpVersion = (detector as any).extractPhpVersion(composer);
        const symfonyVersion = (detector as any).extractSymfonyVersion(composer);
        assert.strictEqual(phpVersion, '8.2+');
        assert.strictEqual(symfonyVersion, '6.4/7+');
    });
});
