import React, { useState } from 'react';
import { LodashExample, lodashCategories } from '@/lib/lodashExamples';

interface SidebarProps {
  examples: LodashExample[];
  selectedExample: LodashExample | null;
  onSelectExample: (example: LodashExample) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ examples, selectedExample, onSelectExample }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(lodashCategories)
  );

  const toggleCategory = (category: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(category)) {
      newExpanded.delete(category);
    } else {
      newExpanded.add(category);
    }
    setExpandedCategories(newExpanded);
  };

  const filteredExamples = examples.filter(
    (example) =>
      example.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      example.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const examplesByCategory = lodashCategories.reduce((acc, category) => {
    acc[category] = filteredExamples.filter((ex) => ex.category === category);
    return acc;
  }, {} as Record<string, LodashExample[]>);

  return (
    <div
      style={{
        width: '280px',
        height: '100vh',
        backgroundColor: '#252526',
        borderRight: '1px solid #333',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '20px',
          borderBottom: '1px solid #333',
          backgroundColor: '#1e1e1e',
        }}
      >
        <h1
          style={{
            margin: '0 0 8px 0',
            fontSize: '18px',
            fontWeight: 600,
            color: '#4ec9b0',
          }}
        >
          Lodash Playground
        </h1>
        <p style={{ margin: 0, fontSize: '12px', color: '#858585' }}>
          Interactive examples for all Lodash functions
        </p>
      </div>

      {/* Search */}
      <div style={{ padding: '12px' }}>
        <input
          type="text"
          placeholder="Search functions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            padding: '8px 12px',
            fontSize: '13px',
            backgroundColor: '#3c3c3c',
            border: '1px solid #4a4a4a',
            borderRadius: '4px',
            color: '#d4d4d4',
            outline: 'none',
          }}
        />
      </div>

      {/* Examples List */}
      <div style={{ flex: 1, overflow: 'auto', padding: '0 8px' }}>
        {lodashCategories.map((category) => {
          const categoryExamples = examplesByCategory[category];
          if (categoryExamples.length === 0) return null;

          const isExpanded = expandedCategories.has(category);

          return (
            <div key={category} style={{ marginBottom: '8px' }}>
              <div
                onClick={() => toggleCategory(category)}
                style={{
                  padding: '8px 12px',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#cccccc',
                  cursor: 'pointer',
                  backgroundColor: '#2d2d2d',
                  borderRadius: '4px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  userSelect: 'none',
                }}
              >
                <span>{category}</span>
                <span style={{ fontSize: '10px' }}>
                  {isExpanded ? '▼' : '▶'} {categoryExamples.length}
                </span>
              </div>

              {isExpanded && (
                <div style={{ marginTop: '4px' }}>
                  {categoryExamples.map((example) => (
                    <div
                      key={example.id}
                      onClick={() => onSelectExample(example)}
                      style={{
                        padding: '8px 12px 8px 24px',
                        fontSize: '12px',
                        color: selectedExample?.id === example.id ? '#4ec9b0' : '#d4d4d4',
                        backgroundColor:
                          selectedExample?.id === example.id ? '#37373d' : 'transparent',
                        cursor: 'pointer',
                        borderRadius: '4px',
                        marginBottom: '2px',
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={(e) => {
                        if (selectedExample?.id !== example.id) {
                          e.currentTarget.style.backgroundColor = '#2d2d2d';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (selectedExample?.id !== example.id) {
                          e.currentTarget.style.backgroundColor = 'transparent';
                        }
                      }}
                    >
                      <div style={{ fontWeight: 500, marginBottom: '2px' }}>
                        {example.name}
                      </div>
                      <div
                        style={{
                          fontSize: '11px',
                          color: '#858585',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {example.description}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: '12px',
          borderTop: '1px solid #333',
          fontSize: '11px',
          color: '#858585',
          textAlign: 'center',
        }}
      >
        Total: {examples.length} functions
      </div>
    </div>
  );
};

export default Sidebar;
