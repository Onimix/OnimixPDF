import React from 'react';
import Icon from '../../../components/AppIcon';


const PrivacyAdvantage = () => {
  const privacyFeatures = [
    {
      id: 1,
      icon: "ShieldCheck",
      title: "Client-Side Processing",
      description: "All PDF operations happen directly in your browser using WebAssembly and modern JavaScript APIs."
    },
    {
      id: 2,
      icon: "WifiOff",
      title: "No Server Uploads",
      description: "Your documents never leave your device. No cloud storage, no temporary files, no data transmission."
    },
    {
      id: 3,
      icon: "Eye",
      title: "Zero Tracking",
      description: "We don't collect analytics, cookies, or any personal information. Your privacy is completely protected."
    },
    {
      id: 4,
      icon: "HardDrive",
      title: "Local Storage Only",
      description: "Drafts and preferences are stored locally in your browser's secure storage, never on our servers."
    }
  ];

  const comparisonData = [
    {
      feature: "Document Privacy",
      onimix: "100% Private",
      others: "Uploaded to servers",
      onimixIcon: "ShieldCheck",
      othersIcon: "AlertTriangle"
    },
    {
      feature: "Internet Required",
      onimix: "Works Offline",
      others: "Always Online",
      onimixIcon: "WifiOff",
      othersIcon: "Wifi"
    },
    {
      feature: "Account Registration",
      onimix: "Not Required",
      others: "Usually Required",
      onimixIcon: "UserX",
      othersIcon: "UserPlus"
    },
    {
      feature: "Data Collection",
      onimix: "Zero Tracking",
      others: "Analytics & Ads",
      onimixIcon: "EyeOff",
      othersIcon: "Eye"
    }
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="Lock" size={16} />
            <span>Privacy First</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Your Documents Stay
            <span className="block text-success">Completely Private</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Unlike other PDF editors that upload your sensitive documents to remote servers, OnimixPDF processes everything locally in your browser for maximum privacy and security.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Privacy Features */}
          <div className="space-y-8">
            <div className="space-y-6">
              {privacyFeatures?.map((feature) => (
                <div key={feature?.id} className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-success/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon name={feature?.icon} size={20} className="text-success" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">{feature?.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature?.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-background border border-border rounded-2xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Icon name="Info" size={20} className="text-primary" />
                <h3 className="font-semibold text-foreground">How It Works</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                OnimixPDF uses cutting-edge browser technologies like WebAssembly, Web Workers, and the File System Access API to provide desktop-class PDF editing entirely within your browser. No plugins, no downloads, no compromises.
              </p>
            </div>
          </div>

          {/* Visual Representation */}
          <div className="relative">
            <div className="bg-background border border-border rounded-2xl p-8 shadow-floating">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-success/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon name="Monitor" size={32} className="text-success" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Your Browser</h3>
                <p className="text-muted-foreground">All processing happens here</p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon name="FileText" size={16} className="text-primary" />
                    <span className="text-sm font-medium">document.pdf</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                    <span className="text-xs text-success">Processing</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-center py-4">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Icon name="X" size={16} />
                    <span className="text-sm">No server upload</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Icon name="Download" size={16} className="text-success" />
                    <span className="text-sm font-medium">edited-document.pdf</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span className="text-xs text-success">Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-background border border-border rounded-2xl overflow-hidden">
          <div className="bg-surface border-b border-border px-6 py-4">
            <h3 className="text-xl font-semibold text-foreground text-center">
              OnimixPDF vs Traditional PDF Editors
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left px-6 py-4 font-medium text-foreground">Feature</th>
                  <th className="text-center px-6 py-4 font-medium text-success">OnimixPDF</th>
                  <th className="text-center px-6 py-4 font-medium text-muted-foreground">Other Editors</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData?.map((row, index) => (
                  <tr key={index} className="border-t border-border">
                    <td className="px-6 py-4 font-medium text-foreground">{row?.feature}</td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center space-x-2 text-success">
                        <Icon name={row?.onimixIcon} size={16} />
                        <span className="font-medium">{row?.onimix}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center space-x-2 text-muted-foreground">
                        <Icon name={row?.othersIcon} size={16} />
                        <span>{row?.others}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyAdvantage;