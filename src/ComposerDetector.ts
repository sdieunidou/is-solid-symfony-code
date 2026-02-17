import * as vscode from 'vscode';
import * as path from 'path';
import { Versions } from './types';

export class ComposerDetector {
    public async getVersions(startPath: string): Promise<Versions> {
        let currentPath = startPath;
        const workspaceFolders = vscode.workspace.workspaceFolders;
        const rootPath = workspaceFolders && workspaceFolders.length > 0 ? workspaceFolders[0].uri.fsPath : undefined;

        while (currentPath) {
            const composerPath = path.join(currentPath, 'composer.json');
            try {
                const composerUri = vscode.Uri.file(composerPath);
                const contentBuffer = await vscode.workspace.fs.readFile(composerUri);
                const composer = JSON.parse(new TextDecoder().decode(contentBuffer));

                return {
                    php: this.extractPhpVersion(composer),
                    symfony: this.extractSymfonyVersion(composer)
                };
            } catch {
                // Not found or invalid, move up if not at root
                const parentPath = path.dirname(currentPath);
                if (parentPath === currentPath || (rootPath && !currentPath.startsWith(rootPath))) {
                    break;
                }
                currentPath = parentPath;
            }
        }

        return { php: '8.2+', symfony: '6.4/7+' }; // Default fallbacks
    }

    private extractPhpVersion(composer: any): string {
        return composer?.require?.php || '8.2+';
    }

    private extractSymfonyVersion(composer: any): string {
        const symfonyFramework = composer?.require?.['symfony/framework-bundle'] ||
            composer?.require?.['symfony/symfony'];
        return symfonyFramework || '6.4/7+';
    }
}
