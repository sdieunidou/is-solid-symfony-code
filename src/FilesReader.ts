import * as vscode from 'vscode';
import * as path from 'path';
import { FileContent } from './types';

export class FilesReader {
    public async readFiles(uris: vscode.Uri[]): Promise<FileContent[]> {
        const results: FileContent[] = [];
        for (const uri of uris) {
            try {
                const contentBuffer = await vscode.workspace.fs.readFile(uri);
                results.push({
                    fileName: path.basename(uri.fsPath),
                    content: new TextDecoder().decode(contentBuffer)
                });
            } catch (err) {
                vscode.window.showErrorMessage(`Failed to read file: ${uri.fsPath}`);
            }
        }
        return results;
    }
}
