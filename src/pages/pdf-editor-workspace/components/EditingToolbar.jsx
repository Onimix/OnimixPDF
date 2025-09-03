import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EditingToolbar = ({
  selectedTool = 'select',
  onToolSelect = () => {},
  onUndo = () => {},
  onRedo = () => {},
  canUndo = false,
  canRedo = false,
  onSave = () => {},
  onExport = () => {},
  isSaving = false,
  className = ''
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toolGroups = [
    {
      name: 'Selection',
      tools: [
        { id: 'select', name: 'Select', icon: 'MousePointer', tooltip: 'Select and move objects' },
        { id: 'pan', name: 'Pan', icon: 'Hand', tooltip: 'Pan around document' }
      ]
    },
    {
      name: 'Text',
      tools: [
        { id: 'text', name: 'Text', icon: 'Type', tooltip: 'Add text overlay' },
        { id: 'textbox', name: 'Text Box', icon: 'Square', tooltip: 'Add text box' }
      ]
    },
    {
      name: 'Annotations',
      tools: [
        { id: 'highlight', name: 'Highlight', icon: 'Highlighter', tooltip: 'Highlight text' },
        { id: 'underline', name: 'Underline', icon: 'Underline', tooltip: 'Underline text' },
        { id: 'strikethrough', name: 'Strike', icon: 'Strikethrough', tooltip: 'Strikethrough text' },
        { id: 'note', name: 'Note', icon: 'StickyNote', tooltip: 'Add sticky note' }
      ]
    },
    {
      name: 'Drawing',
      tools: [
        { id: 'pen', name: 'Pen', icon: 'Pen', tooltip: 'Freehand drawing' },
        { id: 'eraser', name: 'Eraser', icon: 'Eraser', tooltip: 'Erase drawings' }
      ]
    },
    {
      name: 'Shapes',
      tools: [
        { id: 'rectangle', name: 'Rectangle', icon: 'Square', tooltip: 'Draw rectangle' },
        { id: 'circle', name: 'Circle', icon: 'Circle', tooltip: 'Draw circle' },
        { id: 'arrow', name: 'Arrow', icon: 'ArrowRight', tooltip: 'Draw arrow' },
        { id: 'line', name: 'Line', icon: 'Minus', tooltip: 'Draw line' }
      ]
    },
    {
      name: 'Media',
      tools: [
        { id: 'image', name: 'Image', icon: 'Image', tooltip: 'Insert image' },
        { id: 'signature', name: 'Signature', icon: 'PenTool', tooltip: 'Add signature' },
        { id: 'stamp', name: 'Stamp', icon: 'Stamp', tooltip: 'Add stamp' }
      ]
    }
  ];

  const fileActions = [
    { id: 'save', name: 'Save', icon: 'Save', tooltip: 'Save document' },
    { id: 'export', name: 'Export', icon: 'Download', tooltip: 'Export PDF' },
    { id: 'print', name: 'Print', icon: 'Printer', tooltip: 'Print document' },
    { id: 'share', name: 'Share', icon: 'Share', tooltip: 'Share document' }
  ];

  const handleToolSelect = (toolId) => {
    onToolSelect(toolId);
  };

  const handleFileAction = (actionId) => {
    switch (actionId) {
      case 'save':
        onSave();
        break;
      case 'export':
        onExport();
        break;
      case 'print':
        window.print();
        break;
      case 'share':
        // Handle share functionality
        break;
      default:
        break;
    }
  };

  if (isCollapsed) {
    return (
      <div className={`bg-surface border-b border-border p-2 ${className}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsCollapsed(false)}
              iconName="ChevronDown"
              className="w-8 h-8"
            />
            <span className="text-sm font-medium">Tools</span>
            <div className="w-px h-4 bg-border" />
            <span className="text-xs text-muted-foreground capitalize">{selectedTool}</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={onUndo}
              disabled={!canUndo}
              iconName="Undo"
              className="w-8 h-8"
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={onRedo}
              disabled={!canRedo}
              iconName="Redo"
              className="w-8 h-8"
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleFileAction('save')}
              loading={isSaving}
              iconName="Save"
              className="w-8 h-8"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-surface border-b border-border ${className}`}>
      {/* Main Toolbar */}
      <div className="flex items-center justify-between p-2">
        <div className="flex items-center space-x-1">
          {/* Collapse Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(true)}
            iconName="ChevronUp"
            className="w-8 h-8"
          />
          
          <div className="w-px h-6 bg-border mx-2" />
          
          {/* Undo/Redo */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onUndo}
            disabled={!canUndo}
            iconName="Undo"
            className="w-8 h-8"
          />
          <Button
            variant="ghost"
            size="icon"
            onClick={onRedo}
            disabled={!canRedo}
            iconName="Redo"
            className="w-8 h-8"
          />
          
          <div className="w-px h-6 bg-border mx-2" />
          
          {/* Tool Groups */}
          {toolGroups?.map((group, groupIndex) => (
            <React.Fragment key={group?.name}>
              <div className="flex items-center space-x-1">
                {group?.tools?.map((tool) => (
                  <Button
                    key={tool?.id}
                    variant={selectedTool === tool?.id ? "default" : "ghost"}
                    size="icon"
                    onClick={() => handleToolSelect(tool?.id)}
                    iconName={tool?.icon}
                    className="w-8 h-8"
                    title={tool?.tooltip}
                  />
                ))}
              </div>
              {groupIndex < toolGroups?.length - 1 && (
                <div className="w-px h-6 bg-border mx-2" />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* File Actions */}
        <div className="flex items-center space-x-1">
          {fileActions?.map((action) => (
            <Button
              key={action?.id}
              variant="ghost"
              size="icon"
              onClick={() => handleFileAction(action?.id)}
              iconName={action?.icon}
              className="w-8 h-8"
              title={action?.tooltip}
              loading={action?.id === 'save' && isSaving}
            />
          ))}
        </div>
      </div>
      {/* Tool Options Bar */}
      <div className="px-4 py-2 bg-muted/30 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {toolGroups?.find(group => group?.tools?.some(tool => tool?.id === selectedTool))?.name || 'Selection'} Tool
            </span>
            
            {/* Tool-specific options */}
            {(selectedTool === 'text' || selectedTool === 'textbox') && (
              <div className="flex items-center space-x-2">
                <select className="text-xs border border-border rounded px-2 py-1 bg-background">
                  <option>Arial</option>
                  <option>Helvetica</option>
                  <option>Times New Roman</option>
                </select>
                <select className="text-xs border border-border rounded px-2 py-1 bg-background">
                  <option>12px</option>
                  <option>14px</option>
                  <option>16px</option>
                  <option>18px</option>
                </select>
                <Button variant="ghost" size="icon" iconName="Bold" className="w-6 h-6" />
                <Button variant="ghost" size="icon" iconName="Italic" className="w-6 h-6" />
                <input type="color" className="w-6 h-6 border border-border rounded" defaultValue="#000000" />
              </div>
            )}
            
            {(selectedTool === 'pen' || selectedTool === 'highlight') && (
              <div className="flex items-center space-x-2">
                <input type="range" min="1" max="10" defaultValue="2" className="w-16" />
                <span className="text-xs text-muted-foreground">Thickness</span>
                <input type="color" className="w-6 h-6 border border-border rounded" defaultValue="#ffff00" />
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Icon name="Info" size={12} />
            <span>Click on the document to use the selected tool</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditingToolbar;