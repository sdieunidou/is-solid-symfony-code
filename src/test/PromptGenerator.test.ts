import * as assert from 'assert';
import { PromptGenerator } from '../PromptGenerator';
import { Versions, FileContent } from '../types';

suite('PromptGenerator Test Suite', () => {
    const generator = new PromptGenerator();

    test('Variable replacement works', () => {
        const basePrompt = 'PHP: {PHP_VERSION}, Symfony: {SYMFONY_VERSION}';
        const versions: Versions = { php: '8.3', symfony: '7.0' };
        const files: FileContent[] = [];

        const result = generator.generate(basePrompt, files, versions);
        assert.ok(result.includes('PHP: 8.3'));
        assert.ok(result.includes('Symfony: 7.0'));
    });

    test('File content inclusion works', () => {
        const basePrompt = 'Review this:';
        const versions: Versions = { php: '8.2', symfony: '6.4' };
        const files: FileContent[] = [
            { fileName: 'test.php', content: '<?php echo "hello";' }
        ];

        const result = generator.generate(basePrompt, files, versions);
        assert.ok(result.includes('--- FILE: test.php ---'));
        assert.ok(result.includes('<?php echo "hello";'));
    });
});
