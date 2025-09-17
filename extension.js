const vscode = require('vscode')

function activate(context) {
    // Defer listener registration to the next tick to avoid competing with startup
    setTimeout(() => {
        console.log('✅ Auto ESC extension activated')

        const sub = vscode.window.onDidChangeActiveTextEditor((editor) => {
            if (!editor) return
            // Only send ESC when there’s a real text document (skip terminals/custom editors)
            if (
                (editor.document && editor.document.uri && editor.document.uri.scheme === 'file') ||
                editor.document.uri.scheme === 'vscode-userdata' ||
                editor.document.uri.scheme === 'vscode-remote'
            ) {
                vscode.commands.executeCommand('extension.vim_escape').then(
                    () => {},
                    (err) => console.error('Failed to send ESC to Vim:', err)
                )
            }
        })
        context.subscriptions.push(sub)
    }, 0)
}

function deactivate() {}
module.exports = { activate, deactivate }
