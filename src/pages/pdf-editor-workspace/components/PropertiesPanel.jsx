import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const PropertiesPanel = ({
  isVisible = true,
  onToggle = () => {},
  selectedElement = null,
  onElementUpdate = () => {},
  onElementDelete = () => {},
  className = ''
}) => {
  const [activeTab, setActiveTab] = useState('properties');

  const tabs = [
    { id: 'properties', name: 'Properties', icon: 'Settings' },
    { id: 'layers', name: 'Layers', icon: 'Layers' },
    { id: 'history', name: 'History', icon: 'History' }
  ];

  // Mock layers data
  const mockLayers = [
    { id: 1, name: 'Background', type: 'background', visible: true, locked: false },
    { id: 2, name: 'Text Layer 1', type: 'text', visible: true, locked: false },
    { id: 3, name: 'Annotation Layer', type: 'annotation', visible: true, locked: false },
    { id: 4, name: 'Signature', type: 'signature', visible: true, locked: false }
  ];

  // Mock history data
  const mockHistory = [
    { id: 1, action: 'Added text', timestamp: '2 minutes ago' },
    { id: 2, action: 'Added highlight', timestamp: '5 minutes ago' },
    { id: 3, action: 'Inserted image', timestamp: '8 minutes ago' },
    { id: 4, action: 'Created signature', timestamp: '12 minutes ago' },
    { id: 5, action: 'Document opened', timestamp: '15 minutes ago' }
  ];

  const handlePropertyChange = (property, value) => {
    if (selectedElement) {
      onElementUpdate(selectedElement?.id, { [property]: value });
    }
  };

  const renderTextProperties = () => (
    <div className="space-y-4">
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-2 block">Content</label>
        <textarea
          value={selectedElement?.content || ''}
          onChange={(e) => handlePropertyChange('content', e?.target?.value)}
          className="w-full p-2 text-sm border border-border rounded-lg bg-background resize-none"
          rows={3}
          placeholder="Enter text content..."
        />
      </div>
      
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1 block">Font Family</label>
          <select
            value={selectedElement?.fontFamily || 'Arial'}
            onChange={(e) => handlePropertyChange('fontFamily', e?.target?.value)}
            className="w-full p-2 text-sm border border-border rounded-lg bg-background"
          >
            <option value="Arial">Arial</option>
            <option value="Helvetica">Helvetica</option>
            <option value="Times New Roman">Times New Roman</option>
            <option value="Courier New">Courier New</option>
          </select>
        </div>
        
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1 block">Font Size</label>
          <input
            type="number"
            value={selectedElement?.fontSize || 16}
            onChange={(e) => handlePropertyChange('fontSize', parseInt(e?.target?.value))}
            className="w-full p-2 text-sm border border-border rounded-lg bg-background"
            min="8"
            max="72"
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button
          variant={selectedElement?.bold ? "default" : "outline"}
          size="sm"
          onClick={() => handlePropertyChange('bold', !selectedElement?.bold)}
          iconName="Bold"
          className="flex-1"
        />
        <Button
          variant={selectedElement?.italic ? "default" : "outline"}
          size="sm"
          onClick={() => handlePropertyChange('italic', !selectedElement?.italic)}
          iconName="Italic"
          className="flex-1"
        />
        <Button
          variant={selectedElement?.underline ? "default" : "outline"}
          size="sm"
          onClick={() => handlePropertyChange('underline', !selectedElement?.underline)}
          iconName="Underline"
          className="flex-1"
        />
      </div>
      
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-2 block">Text Color</label>
        <div className="flex items-center space-x-2">
          <input
            type="color"
            value={selectedElement?.color || '#000000'}
            onChange={(e) => handlePropertyChange('color', e?.target?.value)}
            className="w-8 h-8 border border-border rounded"
          />
          <input
            type="text"
            value={selectedElement?.color || '#000000'}
            onChange={(e) => handlePropertyChange('color', e?.target?.value)}
            className="flex-1 p-2 text-sm border border-border rounded-lg bg-background font-mono"
            placeholder="#000000"
          />
        </div>
      </div>
    </div>
  );

  const renderAnnotationProperties = () => (
    <div className="space-y-4">
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-2 block">Annotation Type</label>
        <div className="text-sm font-medium capitalize">{selectedElement?.type || 'Unknown'}</div>
      </div>
      
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-2 block">Color</label>
        <div className="flex items-center space-x-2">
          <input
            type="color"
            value={selectedElement?.color || '#ffff00'}
            onChange={(e) => handlePropertyChange('color', e?.target?.value)}
            className="w-8 h-8 border border-border rounded"
          />
          <input
            type="text"
            value={selectedElement?.color || '#ffff00'}
            onChange={(e) => handlePropertyChange('color', e?.target?.value)}
            className="flex-1 p-2 text-sm border border-border rounded-lg bg-background font-mono"
            placeholder="#ffff00"
          />
        </div>
      </div>
      
      {selectedElement?.type === 'highlight' && (
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-2 block">Opacity</label>
          <div className="flex items-center space-x-2">
            <input
              type="range"
              min="0"
              max="100"
              value={selectedElement?.opacity || 50}
              onChange={(e) => handlePropertyChange('opacity', parseInt(e?.target?.value))}
              className="flex-1"
            />
            <span className="text-sm font-medium w-12">{selectedElement?.opacity || 50}%</span>
          </div>
        </div>
      )}
      
      {selectedElement?.strokeWidth !== undefined && (
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-2 block">Stroke Width</label>
          <div className="flex items-center space-x-2">
            <input
              type="range"
              min="1"
              max="10"
              value={selectedElement?.strokeWidth || 2}
              onChange={(e) => handlePropertyChange('strokeWidth', parseInt(e?.target?.value))}
              className="flex-1"
            />
            <span className="text-sm font-medium w-8">{selectedElement?.strokeWidth || 2}px</span>
          </div>
        </div>
      )}
    </div>
  );

  const renderLayersTab = () => (
    <div className="space-y-2">
      {mockLayers?.map((layer) => (
        <div
          key={layer?.id}
          className="flex items-center justify-between p-2 rounded-lg border border-border hover:bg-muted/50"
        >
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              iconName={layer?.visible ? "Eye" : "EyeOff"}
              className="w-6 h-6"
            />
            <Icon name={layer?.type === 'text' ? 'Type' : layer?.type === 'annotation' ? 'Highlighter' : 'FileText'} size={14} />
            <span className="text-sm">{layer?.name}</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            iconName={layer?.locked ? "Lock" : "Unlock"}
            className="w-6 h-6"
          />
        </div>
      ))}
    </div>
  );

  const renderHistoryTab = () => (
    <div className="space-y-2">
      {mockHistory?.map((item) => (
        <div
          key={item?.id}
          className="flex items-center justify-between p-2 rounded-lg border border-border hover:bg-muted/50 cursor-pointer"
        >
          <div>
            <div className="text-sm font-medium">{item?.action}</div>
            <div className="text-xs text-muted-foreground">{item?.timestamp}</div>
          </div>
          <Icon name="RotateCcw" size={14} className="text-muted-foreground" />
        </div>
      ))}
    </div>
  );

  if (!isVisible) {
    return (
      <div className={`w-12 bg-surface border-l border-border flex flex-col ${className}`}>
        <div className="p-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            iconName="PanelRight"
            className="w-8 h-8"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`w-80 bg-surface border-l border-border flex flex-col ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Settings" size={16} className="text-muted-foreground" />
          <span className="font-medium text-sm">Properties</span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          iconName="PanelRightClose"
          className="w-8 h-8"
        />
      </div>
      {/* Tabs */}
      <div className="flex border-b border-border">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex-1 flex items-center justify-center space-x-1 py-2 text-sm transition-colors ${
              activeTab === tab?.id
                ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }`}
          >
            <Icon name={tab?.icon} size={14} />
            <span>{tab?.name}</span>
          </button>
        ))}
      </div>
      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'properties' && (
          <div>
            {!selectedElement ? (
              <div className="text-center py-8">
                <Icon name="MousePointer" size={32} className="mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">Select an element to view properties</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Element Info */}
                <div className="p-3 bg-muted/30 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium capitalize">{selectedElement?.type} Element</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onElementDelete(selectedElement?.id)}
                      iconName="Trash2"
                      className="w-6 h-6 text-error hover:text-error"
                    />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Position: {Math.round(selectedElement?.x || 0)}, {Math.round(selectedElement?.y || 0)}
                  </div>
                </div>

                {/* Properties based on element type */}
                {selectedElement?.type === 'text' && renderTextProperties()}
                {(selectedElement?.type === 'highlight' || selectedElement?.type === 'annotation') && renderAnnotationProperties()}
              </div>
            )}
          </div>
        )}

        {activeTab === 'layers' && renderLayersTab()}
        {activeTab === 'history' && renderHistoryTab()}
      </div>
    </div>
  );
};

export default PropertiesPanel;