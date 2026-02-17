import * as vscode from 'vscode';
import * as path from 'path';
import { ComposerDetector } from './ComposerDetector';
import { FilesReader } from './FilesReader';
import { PromptGenerator } from './PromptGenerator';
import { PromptWebviewPanel } from './PromptWebviewPanel';

/**
 * Main Extension logic orchestrator
 */
class Extension {
	private composerDetector = new ComposerDetector();
	private filesReader = new FilesReader();
	private promptGenerator = new PromptGenerator();
	private webviewPanel: PromptWebviewPanel;

	constructor(private context: vscode.ExtensionContext) {
		this.webviewPanel = new PromptWebviewPanel(context);
	}

	public async generateSolidPrompt(uri: vscode.Uri, uris: vscode.Uri[]) {
		const selectedUris = uris && uris.length > 0 ? uris : (uri ? [uri] : []);

		if (selectedUris.length === 0) {
			vscode.window.showWarningMessage('No files selected.');
			return;
		}

		const startPath = path.dirname(selectedUris[0].fsPath);
		const [versions, fileContents] = await Promise.all([
			this.composerDetector.getVersions(startPath),
			this.filesReader.readFiles(selectedUris)
		]);

		const config = vscode.workspace.getConfiguration('isSolidSymfonyCode');
		const basePrompt = config.get<string>('basePrompt') || '';

		const finalPrompt = this.promptGenerator.generate(basePrompt, fileContents, versions);

		this.webviewPanel.show(finalPrompt);
	}
}

export function activate(context: vscode.ExtensionContext) {
	console.log('Extension "is-solid-symfony-code" is now active!');

	const extension = new Extension(context);

	const disposable = vscode.commands.registerCommand(
		'is-solid-symfony-code.generateSolidPrompt',
		(uri: vscode.Uri, uris: vscode.Uri[]) => extension.generateSolidPrompt(uri, uris)
	);

	const resetDisposable = vscode.commands.registerCommand(
		'is-solid-symfony-code.resetBasePrompt',
		() => {
			const config = vscode.workspace.getConfiguration('isSolidSymfonyCode');
			config.update('basePrompt', undefined, vscode.ConfigurationTarget.Global);
			vscode.window.showInformationMessage('SOLID Base Prompt has been reset to default.');
		}
	);

	context.subscriptions.push(disposable, resetDisposable);
}

export function deactivate() { }
