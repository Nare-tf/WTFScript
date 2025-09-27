const vscode = require('vscode');

const keywords = [
  "yo_this_exists", "give_this_shit", "say_that_shit", "listen_up_bitch",
  "sum_this_crap", "minus_the_damn_thing",
  "if_the_hell", "otherwise_fuck_it", "keep_doing_this_shit", "done_with_this_shit",
  "heres_the_damn_plan", "take_this_and_go", "wtf_is_this"
];

let _storedVars = []; // Optional: live-tracked declared vars

function activate(context) {
  const provider = vscode.languages.registerCompletionItemProvider(
    "wtf",
    {
      provideCompletionItems(document, _position) {
        const suggestions = keywords.map(keyword => {
          const item = new vscode.CompletionItem(keyword, vscode.CompletionItemKind.Keyword);
          item.insertText = keyword + " ";
          return item;
        });

        // Get variable names from the document
        const text = document.getText();
        const varRegex = /yo_this_exists\s+(\w+)/g;
        let match;
        while ((match = varRegex.exec(text)) !== null) {
          const varItem = new vscode.CompletionItem(match[1], vscode.CompletionItemKind.Variable);
          varItem.insertText = match[1];
          suggestions.push(varItem);
        }

        return suggestions;
      }
    },
    " " // Trigger on space
  );

  context.subscriptions.push(provider);
}

exports.activate = activate;

function deactivate() {}

module.exports = {
    activate,
    deactivate
};
