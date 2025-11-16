import React, { useState, useEffect } from 'react';
import Editor from 'react-simple-code-editor';
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript';
import 'prismjs/themes/prism-tomorrow.css';

interface CodeEditorProps {
  value: string;
  onChange: (code: string) => void;
  onRun: () => void;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ value, onChange, onRun }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const highlight = (code: string) => {
    if (!mounted) return code;
    return Prism.highlight(code, Prism.languages.javascript, 'javascript');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Ctrl/Cmd + Enter to run
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onRun();
    }
  };

  if (!mounted) {
    return (
      <div style={{ padding: '20px', color: '#666' }}>
        Loading editor...
      </div>
    );
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div
        style={{
          flex: 1,
          overflow: 'auto',
          backgroundColor: '#1e1e1e',
          border: '1px solid #333',
          borderRadius: '4px',
        }}
        onKeyDown={handleKeyDown}
      >
        <Editor
          value={value}
          onValueChange={onChange}
          highlight={highlight}
          padding={15}
          style={{
            fontFamily: '"Fira Code", "Menlo", "Monaco", "Courier New", monospace',
            fontSize: 14,
            lineHeight: 1.6,
            minHeight: '100%',
            backgroundColor: '#1e1e1e',
            color: '#d4d4d4',
          }}
          textareaClassName="code-editor-textarea"
        />
      </div>
    </div>
  );
};

export default CodeEditor;
