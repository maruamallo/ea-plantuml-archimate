import * as vscode from "vscode";
import { ARCHIMATE_DOCS_ES, MacroDoc as MacroDocES } from "./archimate-docs.es";
import { ARCHIMATE_DOCS_EN, MacroDoc as MacroDocEN } from "./archimate-docs.en";

// same shape on both files
type MacroDoc = MacroDocES | MacroDocEN;

const LANG_IDS = ["plantuml", "puml"];

function resolveLanguage(): "es" | "en" {
  const cfg = vscode.workspace.getConfiguration("eaArchiMateHover");
  const setting = cfg.get<string>("language", "auto");

  if (setting === "es" || setting === "en") return setting;

  // auto: derive from VS Code UI language
  const ui = vscode.env.language?.toLowerCase() ?? "en";
  return ui.startsWith("es") ? "es" : "en";
}

function getDocs(): Record<string, MacroDoc> {
  return resolveLanguage() === "es" ? (ARCHIMATE_DOCS_ES as unknown as Record<string, MacroDoc>) : (ARCHIMATE_DOCS_EN as unknown as Record<string, MacroDoc>);
}

function asMarkdown(doc: MacroDoc): vscode.MarkdownString {
  const md = new vscode.MarkdownString(undefined, true);
  md.isTrusted = false;

  md.appendMarkdown(`### ${doc.name}\n\n`);
  if (doc.signature) md.appendMarkdown(`**Signature:** \`${doc.signature}\`\n\n`);
  md.appendMarkdown(`${doc.summary}\n\n`);

  if (doc.details?.length) {
    md.appendMarkdown("**Details:**\n");
    for (const line of doc.details) md.appendMarkdown(`- ${line}\n`);
    md.appendMarkdown("\n");
  }

  if (doc.examples?.length) {
    md.appendMarkdown("**Examples:**\n");
    for (const ex of doc.examples) {
      md.appendMarkdown(`\n\`\`\`plantuml\n${ex}\n\`\`\`\n`);
    }
  }

  return md;
}

function getWordAt(document: vscode.TextDocument, position: vscode.Position): string | null {
  const range = document.getWordRangeAtPosition(position, /[A-Za-z_][A-Za-z0-9_]*/);
  if (!range) return null;
  return document.getText(range);
}

export function activate(context: vscode.ExtensionContext) {
  const cfg = vscode.workspace.getConfiguration("eaArchiMateHover");

  // --- Hover Provider ---
  if (cfg.get<boolean>("enableHover", true)) {
    const hoverProvider: vscode.HoverProvider = {
      provideHover(document, position) {
        const word = getWordAt(document, position);
        if (!word) return;

        const DOCS = getDocs();
        const doc = DOCS[word];
        if (!doc) return;

        return new vscode.Hover(asMarkdown(doc));
      }
    };

    for (const lang of LANG_IDS) {
      context.subscriptions.push(vscode.languages.registerHoverProvider(lang, hoverProvider));
    }
  }

  // --- Completion Provider (optional) ---
  if (cfg.get<boolean>("enableCompletions", true)) {
    const completionProvider: vscode.CompletionItemProvider = {
      provideCompletionItems() {
        const DOCS = getDocs();
        const items: vscode.CompletionItem[] = [];

        for (const key of Object.keys(DOCS)) {
          const d = DOCS[key];
          const item = new vscode.CompletionItem(key, vscode.CompletionItemKind.Function);
          item.detail = d.signature ?? "ArchiMate macro";
          item.documentation = asMarkdown(d);

          // Simple insertion: MacroName($1)
          item.insertText = new vscode.SnippetString(`${key}($1)`);

          items.push(item);
        }

        return items;
      }
    };

    for (const lang of LANG_IDS) {
      context.subscriptions.push(
        vscode.languages.registerCompletionItemProvider(lang, completionProvider, "_")
      );
    }
  }
}

export function deactivate() {}
