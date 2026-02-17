import * as assert from 'assert';
import * as vscode from 'vscode';
import { FilesReader } from '../FilesReader';

suite('FilesReader Test Suite', () => {
    const reader = new FilesReader();

    test('Encapsulation of file reading exists', () => {
        assert.ok(reader.readFiles instanceof Function);
    });
});
