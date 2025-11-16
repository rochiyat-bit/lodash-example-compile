import React from 'react';

export interface OutputLog {
  type: 'log' | 'error' | 'result';
  message: string;
  timestamp: number;
}

interface OutputPanelProps {
  logs: OutputLog[];
  onClear: () => void;
}

const OutputPanel: React.FC<OutputPanelProps> = ({ logs, onClear }) => {
  const formatValue = (value: any): string => {
    if (value === undefined) return 'undefined';
    if (value === null) return 'null';
    if (typeof value === 'string') return value;
    if (typeof value === 'function') return value.toString();

    try {
      return JSON.stringify(value, null, 2);
    } catch (e) {
      return String(value);
    }
  };

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#1e1e1e',
      border: '1px solid #333',
      borderRadius: '4px',
    }}>
      <div style={{
        padding: '10px 15px',
        borderBottom: '1px solid #333',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#252526'
      }}>
        <span style={{ fontSize: '14px', fontWeight: 500 }}>Console Output</span>
        <button
          onClick={onClear}
          style={{
            padding: '4px 12px',
            fontSize: '12px',
            backgroundColor: '#3c3c3c',
            color: '#d4d4d4',
            border: 'none',
            borderRadius: '3px',
            cursor: 'pointer',
            transition: 'background-color 0.2s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#4a4a4a'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#3c3c3c'}
        >
          Clear
        </button>
      </div>
      <div style={{
        flex: 1,
        overflow: 'auto',
        padding: '10px 15px',
        fontFamily: '"Fira Code", "Menlo", "Monaco", "Courier New", monospace',
        fontSize: '13px',
        lineHeight: 1.6,
      }}>
        {logs.length === 0 ? (
          <div style={{ color: '#666', fontStyle: 'italic' }}>
            Run code to see output...
          </div>
        ) : (
          logs.map((log, index) => (
            <div
              key={index}
              style={{
                marginBottom: '8px',
                paddingBottom: '8px',
                borderBottom: index < logs.length - 1 ? '1px solid #2d2d2d' : 'none',
              }}
            >
              {log.type === 'error' ? (
                <div style={{ color: '#f48771' }}>
                  <strong>Error:</strong> {log.message}
                </div>
              ) : log.type === 'result' ? (
                <div>
                  <div style={{ color: '#858585', fontSize: '11px', marginBottom: '4px' }}>
                    Return value:
                  </div>
                  <pre style={{
                    margin: 0,
                    color: '#4ec9b0',
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}>
                    {formatValue(log.message)}
                  </pre>
                </div>
              ) : (
                <div style={{ color: '#d4d4d4' }}>
                  {log.message}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default OutputPanel;
