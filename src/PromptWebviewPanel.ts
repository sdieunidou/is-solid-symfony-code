import * as vscode from 'vscode';

export class PromptWebviewPanel {
    constructor(private context: vscode.ExtensionContext) { }

    public show(promptText: string) {
        const panel = vscode.window.createWebviewPanel(
            'solidPrompt',
            'Generated SOLID Prompt',
            vscode.ViewColumn.Active,
            { enableScripts: true }
        );

        panel.webview.html = this.getWebviewContent(promptText);

        panel.webview.onDidReceiveMessage(message => {
            if (message.command === 'copy') {
                vscode.env.clipboard.writeText(promptText);
                vscode.window.showInformationMessage('Prompt copied to clipboard!');
            }
        }, undefined, this.context.subscriptions);
    }

    private getWebviewContent(prompt: string) {
        const escapedPrompt = prompt
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SOLID Prompt</title>
    <style>
        body { font-family: var(--vscode-font-family); color: var(--vscode-editor-foreground); background-color: var(--vscode-editor-background); padding: 20px; line-height: 1.5; }
        pre { background: var(--vscode-textCodeBlock-background); padding: 15px; border-radius: 5px; white-space: pre-wrap; word-wrap: break-word; font-family: var(--vscode-editor-font-family); font-size: var(--vscode-editor-font-size); }
        .controls { margin-bottom: 20px; position: sticky; top: 0; background: var(--vscode-editor-background); padding: 10px 0; border-bottom: 1px solid var(--vscode-panel-border); display: flex; gap: 10px; align-items: center; }
        button { background: var(--vscode-button-background); color: var(--vscode-button-foreground); border: none; padding: 8px 16px; cursor: pointer; border-radius: 2px; }
        button:hover { background: var(--vscode-button-hoverBackground); }
        .info { color: var(--vscode-descriptionForeground); font-size: 0.9em; }
    </style>
</head>
<body>
    <div class="controls">
        <button id="copyBtn">Copy Prompt</button>
        <span class="info">Click to copy the generated prompt for your AI assistant.</span>
    </div>
    <pre id="promptText">${escapedPrompt}</pre>
    <script>
        const vscode = acquireVsCodeApi();
        document.getElementById('copyBtn').addEventListener('click', () => {
            vscode.postMessage({ command: 'copy' });
        });
    </script>
</body>
</html>`;
    }
}
