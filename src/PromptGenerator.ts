import { Versions, FileContent } from './types';

export class PromptGenerator {
    public generate(basePrompt: string, files: FileContent[], versions: Versions): string {
        let prompt = basePrompt
            .replace(/{PHP_VERSION}/g, versions.php)
            .replace(/{SYMFONY_VERSION}/g, versions.symfony);

        prompt += '\n\n';

        for (const file of files) {
            prompt += `--- FILE: ${file.fileName} ---\n\`\`\`php\n${file.content}\n\`\`\`\n\n`;
        }

        return prompt;
    }
}
