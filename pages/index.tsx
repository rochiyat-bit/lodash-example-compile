import React, { useState, useCallback, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import * as _ from 'lodash';
import { lodashExamples, LodashExample } from '@/lib/lodashExamples';
import Sidebar from '@/components/Sidebar';
import { OutputLog } from '@/components/OutputPanel';

// Dynamic imports to avoid SSR issues
const CodeEditor = dynamic(() => import('@/components/CodeEditor'), { ssr: false });
const OutputPanel = dynamic(() => import('@/components/OutputPanel'), { ssr: false });

export default function Home() {
  const [selectedExample, setSelectedExample] = useState<LodashExample | null>(null);
  const [code, setCode] = useState('');
  const [logs, setLogs] = useState<OutputLog[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  // Initialize with first example
  useEffect(() => {
    if (lodashExamples.length > 0 && !selectedExample) {
      setSelectedExample(lodashExamples[0]);
      setCode(lodashExamples[0].code);
    }
  }, [selectedExample]);

  const handleSelectExample = useCallback((example: LodashExample) => {
    setSelectedExample(example);
    setCode(example.code);
    setLogs([]);
  }, []);

  const executeCode = useCallback(() => {
    setIsRunning(true);
    const newLogs: OutputLog[] = [];

    // Create a custom console that captures logs
    const customConsole = {
      log: (...args: any[]) => {
        const message = args
          .map((arg) => {
            if (typeof arg === 'object') {
              try {
                return JSON.stringify(arg, null, 2);
              } catch (e) {
                return String(arg);
              }
            }
            return String(arg);
          })
          .join(' ');
        newLogs.push({
          type: 'log',
          message,
          timestamp: Date.now(),
        });
      },
      error: (...args: any[]) => {
        const message = args.map((arg) => String(arg)).join(' ');
        newLogs.push({
          type: 'error',
          message,
          timestamp: Date.now(),
        });
      },
    };

    try {
      // Create a function with lodash and custom console in scope
      const fn = new Function('_', 'console', code);
      const result = fn(_, customConsole);

      // Add result to logs if it's not undefined
      if (result !== undefined) {
        newLogs.push({
          type: 'result',
          message: result,
          timestamp: Date.now(),
        });
      }
    } catch (error: any) {
      newLogs.push({
        type: 'error',
        message: error.message || String(error),
        timestamp: Date.now(),
      });
    }

    setLogs(newLogs);
    setIsRunning(false);
  }, [code]);

  const handleClearLogs = useCallback(() => {
    setLogs([]);
  }, []);

  const handleRunCode = useCallback(() => {
    executeCode();
  }, [executeCode]);

  return (
    <>
      <Head>
        <title>Lodash Playground - Interactive Examples</title>
        <meta name="description" content="Interactive Lodash playground with live code execution for all Lodash functions" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
        {/* Sidebar */}
        <Sidebar
          examples={lodashExamples}
          selectedExample={selectedExample}
          onSelectExample={handleSelectExample}
        />

        {/* Main Content */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Header */}
          {selectedExample && (
            <div
              style={{
                padding: '20px 24px',
                borderBottom: '1px solid #333',
                backgroundColor: '#1e1e1e',
              }}
            >
              <h2
                style={{
                  margin: '0 0 8px 0',
                  fontSize: '20px',
                  fontWeight: 600,
                  color: '#d4d4d4',
                }}
              >
                {selectedExample.name}
              </h2>
              <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#858585' }}>
                {selectedExample.description}
              </p>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button
                  onClick={handleRunCode}
                  disabled={isRunning}
                  style={{
                    padding: '8px 16px',
                    fontSize: '13px',
                    fontWeight: 500,
                    backgroundColor: isRunning ? '#3c3c3c' : '#0e639c',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: isRunning ? 'not-allowed' : 'pointer',
                    transition: 'background-color 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    if (!isRunning) e.currentTarget.style.backgroundColor = '#1177bb';
                  }}
                  onMouseLeave={(e) => {
                    if (!isRunning) e.currentTarget.style.backgroundColor = '#0e639c';
                  }}
                >
                  {isRunning ? 'Running...' : 'Run Code'}
                </button>
                <span style={{ fontSize: '12px', color: '#666' }}>
                  or press Ctrl/Cmd + Enter
                </span>
              </div>
            </div>
          )}

          {/* Split View: Code Editor and Output */}
          <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
            {/* Left: Code Editor */}
            <div
              style={{
                flex: 1,
                padding: '16px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  marginBottom: '8px',
                  fontSize: '12px',
                  fontWeight: 500,
                  color: '#858585',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              >
                Code Editor
              </div>
              <CodeEditor value={code} onChange={setCode} onRun={handleRunCode} />
            </div>

            {/* Divider */}
            <div
              style={{
                width: '1px',
                backgroundColor: '#333',
                margin: '16px 0',
              }}
            />

            {/* Right: Output Panel */}
            <div
              style={{
                flex: 1,
                padding: '16px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  marginBottom: '8px',
                  fontSize: '12px',
                  fontWeight: 500,
                  color: '#858585',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              >
                Output Preview
              </div>
              <OutputPanel logs={logs} onClear={handleClearLogs} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
