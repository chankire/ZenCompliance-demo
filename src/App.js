import React, { useState, useRef, useEffect } from 'react';
import { Upload, FileText, Search, MessageCircle, BarChart3, BookOpen, Download, Zap, Users, CheckCircle, TrendingUp, AlertTriangle, Clock, Shield, Eye, Target, Globe, Calendar } from 'lucide-react';

const ZenCompliancePro = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [uploadedFiles, setUploadedFiles] = useState([
    { id: 1, name: 'Basel III Framework 2024.pdf', size: '2.4 MB', type: 'pdf', uploadDate: '2024-08-05', status: 'analyzed' },
    { id: 2, name: 'GDPR Amendment Q3 2024.docx', size: '1.1 MB', type: 'docx', uploadDate: '2024-08-03', status: 'analyzed' },
    { id: 3, name: 'MiFID II Updates.pdf', size: '3.2 MB', type: 'pdf', uploadDate: '2024-08-01', status: 'processing' }
  ]);
  const [chatMessages, setChatMessages] = useState([]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [analysisResults, setAnalysisResults] = useState(null);
  const fileInputRef = useRef(null);

  const keyMetrics = [
    { label: 'Compliance Score', value: '94.2%', change: '+2.1%', trend: 'up', color: 'emerald' },
    { label: 'Risk Exposure', value: '$2.4M', change: '-15%', trend: 'down', color: 'blue' },
    { label: 'Pending Actions', value: '7', change: '-3', trend: 'down', color: 'amber' },
    { label: 'Time to Compliance', value: '45 days', change: '-12d', trend: 'down', color: 'purple' }
  ];

  const riskAlerts = [
    { id: 1, type: 'high', title: 'Capital Ratio Below Threshold', description: 'Current ratio 9.8% vs required 10.5%', deadline: '15 days', impact: 'Critical' },
    { id: 2, type: 'medium', title: 'Stress Test Due', description: 'Q3 stress testing deadline approaching', deadline: '30 days', impact: 'High' },
    { id: 3, type: 'low', title: 'Documentation Update', description: 'AML procedures need review', deadline: '60 days', impact: 'Medium' }
  ];

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    const newFiles = files.map(file => ({
      id: Date.now() + Math.random(),
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
      type: file.type,
      uploadDate: new Date().toLocaleDateString(),
      status: 'processing'
    }));
    setUploadedFiles([...uploadedFiles, ...newFiles]);
    
    setTimeout(() => {
      setUploadedFiles(prev => prev.map(file => 
        newFiles.find(f => f.id === file.id) ? { ...file, status: 'analyzed' } : file
      ));
    }, 3000);
  };

  const simulateAnalysis = () => {
    setAnalysisResults({
      keyChanges: [
        "Capital adequacy ratio increased from 8% to 10.5% (Basel III Amendment §4.2.1)",
        "Enhanced derivative risk calculation methodology (MiFID II Update §7.3)",
        "Quarterly stress testing now mandatory (Basel III §12.1)",
        "Customer data retention period reduced to 5 years (GDPR Amendment §3.4)"
      ],
      impactAreas: [
        { area: "Risk Management", priority: "Critical", timeline: "3 months", budget: "$450K", resources: 8 },
        { area: "IT Infrastructure", priority: "High", timeline: "6 months", budget: "$280K", resources: 5 },
        { area: "Compliance Reporting", priority: "Critical", timeline: "2 months", budget: "$120K", resources: 3 },
        { area: "Staff Training", priority: "Medium", timeline: "4 months", budget: "$75K", resources: 12 }
      ],
      executiveSummary: "Basel III amendments introduce critical changes requiring $925K investment and 28 FTEs across 6 months. Immediate focus on capital calculation systems and stress testing infrastructure to meet Q4 deadlines.",
      complianceGap: 23,
      estimatedFines: "$1.2M",
      timeToCompliance: "127 days"
    });
  };

  const handleChatSubmit = () => {
    if (!currentMessage.trim()) return;
    
    const userMessage = { role: 'user', content: currentMessage };
    const responses = {
      "capital requirements": `The new capital adequacy ratio is **10.5%**, increased from 8%. This affects Tier 1 capital calculations and requires implementation by Q4 2024.

**Key Changes:**
• Common Equity Tier 1: minimum 7% (was 4.5%)  
• Additional Tier 1: minimum 1.5% (unchanged)
• Tier 2: minimum 2% (unchanged)

**Citation:** Basel III Amendment 2024, Section 4.2.1, Pages 23-25`,
      "stress testing": `Quarterly stress testing is now **mandatory** for all institutions with assets >$10B. Testing must cover:

• Credit risk scenarios (recession, sector collapse)
• Market risk (interest rate shocks, FX volatility) 
• Operational risk (cyber events, key person risk)
• Liquidity stress (deposit runs, funding freezes)

Results due 30 days after quarter end.

**Citation:** Basel III Framework, Section 12.1-12.4, Pages 87-94`,
      "gdpr changes": `Data retention requirements updated to **maximum 5 years** (reduced from 7). Key changes:

• Customer transaction data: 5 years max
• Marketing consent: 2 years unless renewed
• Right to erasure: 30-day response time (was 60)
• Data breach notification: 72 hours (unchanged)

**Citation:** GDPR Amendment Q3 2024, Article 3.4, Page 12`
    };

    const responseKey = Object.keys(responses).find(key => 
      currentMessage.toLowerCase().includes(key)
    );
    
    const aiResponse = { 
      role: 'assistant', 
      content: responseKey ? responses[responseKey] : `Based on your uploaded regulations, here's what I found regarding "${currentMessage}":

The topic relates to multiple regulatory frameworks in your document library. The most relevant sections are in Basel III (capital requirements) and MiFID II (operational procedures).

For specific guidance, please reference the full regulatory text or ask about particular aspects like implementation timelines, capital calculations, or reporting requirements.

**Citation:** Multiple documents - Basel III §4.2, MiFID II §7.3`,
      citations: responseKey ? [
        responseKey.includes('capital') ? "Basel III Amendment 2024, Section 4.2.1" :
        responseKey.includes('stress') ? "Basel III Framework, Section 12.1-12.4" :
        "GDPR Amendment Q3 2024, Article 3.4"
      ] : ["Basel III Framework", "MiFID II Updates"]
    };
    
    setChatMessages([...chatMessages, userMessage, aiResponse]);
    setCurrentMessage('');
  };

  const MetricCard = ({ metric }) => {
    const getMetricStyle = (color) => {
      switch(color) {
        case 'emerald':
          return {
            bg: 'bg-gradient-to-br from-emerald-50 to-emerald-100',
            border: 'border-emerald-200',
            text: 'text-emerald-700',
            iconBg: 'bg-emerald-200',
            value: 'text-emerald-900'
          };
        case 'blue':
          return {
            bg: 'bg-gradient-to-br from-blue-50 to-blue-100',
            border: 'border-blue-200',
            text: 'text-blue-700',
            iconBg: 'bg-blue-200',
            value: 'text-blue-900'
          };
        case 'amber':
          return {
            bg: 'bg-gradient-to-br from-amber-50 to-amber-100',
            border: 'border-amber-200',
            text: 'text-amber-700',
            iconBg: 'bg-amber-200',
            value: 'text-amber-900'
          };
        case 'purple':
          return {
            bg: 'bg-gradient-to-br from-purple-50 to-purple-100',
            border: 'border-purple-200',
            text: 'text-purple-700',
            iconBg: 'bg-purple-200',
            value: 'text-purple-900'
          };
        default:
          return {
            bg: 'bg-gradient-to-br from-gray-50 to-gray-100',
            border: 'border-gray-200',
            text: 'text-gray-700',
            iconBg: 'bg-gray-200',
            value: 'text-gray-900'
          };
      }
    };

    const style = getMetricStyle(metric.color);
    
    return (
      <div className={`${style.bg} p-6 rounded-xl border ${style.border} hover:shadow-lg transition-all duration-300 hover:scale-105`}>
        <div className="flex items-center justify-between mb-2">
          <h3 className={`${style.text} text-sm font-semibold tracking-wide`}>{metric.label}</h3>
          <div className={`p-2 ${style.iconBg} rounded-lg`}>
            {metric.label.includes('Score') && <Target className={`h-4 w-4 ${style.text}`} />}
            {metric.label.includes('Risk') && <AlertTriangle className={`h-4 w-4 ${style.text}`} />}
            {metric.label.includes('Actions') && <Clock className={`h-4 w-4 ${style.text}`} />}
            {metric.label.includes('Time') && <Calendar className={`h-4 w-4 ${style.text}`} />}
          </div>
        </div>
        <div className="flex items-end justify-between">
          <span className={`text-3xl font-bold ${style.value}`}>{metric.value}</span>
          <div className={`flex items-center text-sm font-medium ${
            metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
          }`}>
            <TrendingUp className={`h-4 w-4 mr-1 ${metric.trend === 'down' ? 'rotate-180' : ''}`} />
            {metric.change}
          </div>
        </div>
      </div>
    );
  };

  const AlertCard = ({ alert }) => (
    <div className={`p-4 rounded-lg border-l-4 ${
      alert.type === 'high' ? 'bg-red-50 border-red-400' :
      alert.type === 'medium' ? 'bg-yellow-50 border-yellow-400' :
      'bg-blue-50 border-blue-400'
    } hover:shadow-md transition-shadow`}>
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-gray-900">{alert.title}</h4>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          alert.type === 'high' ? 'bg-red-200 text-red-800' :
          alert.type === 'medium' ? 'bg-yellow-200 text-yellow-800' :
          'bg-blue-200 text-blue-800'
        }`}>
          {alert.impact}
        </span>
      </div>
      <p className="text-gray-700 text-sm mb-2">{alert.description}</p>
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600">Due in {alert.deadline}</span>
        <button className="text-blue-600 hover:text-blue-800 font-medium">View Details →</button>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {keyMetrics.map((metric, index) => (
          <MetricCard key={index} metric={metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-lg border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900 flex items-center">
                <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
                Critical Risk Alerts
              </h3>
              <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                {riskAlerts.length} Active
              </span>
            </div>
            <div className="p-6 space-y-4">
              {riskAlerts.map(alert => <AlertCard key={alert.id} alert={alert} />)}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 flex items-center">
                <TrendingUp className="h-5 w-5 text-green-500 mr-2" />
                Regulatory Intelligence
              </h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Eye className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-gray-900">247 Regulations</h4>
                  <p className="text-gray-600 text-sm">Actively monitored</p>
                </div>
                <div className="text-center">
                  <div className="bg-gradient-to-br from-green-500 to-teal-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Globe className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-semibold text-gray-900">12 Jurisdictions</h4>
                  <p className="text-gray-600 text-sm">Coverage area</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl shadow-lg text-white p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">Compliance Health</h3>
              <Shield className="h-6 w-6" />
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Overall Score</span>
                  <span>94.2%</span>
                </div>
                <div className="bg-white bg-opacity-20 rounded-full h-2">
                  <div className="bg-white rounded-full h-2 w-full" style={{width: '94%'}}></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold">23</div>
                  <div className="text-xs opacity-80">Requirements</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">2</div>
                  <div className="text-xs opacity-80">Violations</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center">
              <Clock className="h-5 w-5 text-blue-500 mr-2" />
              Recent Activity
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Basel III analysis completed</p>
                  <p className="text-xs text-gray-600">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">MiFID II update detected</p>
                  <p className="text-xs text-gray-600">5 hours ago</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Risk alert generated</p>
                  <p className="text-xs text-gray-600">1 day ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderUpload = () => (
    <div className="space-y-8">
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-dashed border-blue-300 rounded-xl p-12 text-center hover:border-blue-400 transition-colors">
        <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
          <Upload className="h-8 w-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Upload Regulatory Documents</h3>
        <p className="text-gray-600 mb-6">AI-powered analysis of PDF, Word, and text files up to 50MB</p>
        <input
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.txt"
          onChange={handleFileUpload}
          ref={fileInputRef}
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
        >
          Choose Files or Drag & Drop
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900">Document Library</h3>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">{uploadedFiles.length} documents</span>
            <button className="text-blue-600 hover:text-blue-800 font-medium">
              <Search className="h-4 w-4 inline mr-2" />
              Search
            </button>
          </div>
        </div>
        <div className="divide-y divide-gray-100">
          {uploadedFiles.map(file => (
            <div key={file.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{file.name}</h4>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>{file.size}</span>
                      <span>•</span>
                      <span>Uploaded {file.uploadDate}</span>
                      <span>•</span>
                      <span className={`font-medium ${
                        file.status === 'analyzed' ? 'text-green-600' : 'text-yellow-600'
                      }`}>
                        {file.status === 'analyzed' ? 'Analysis Complete' : 'Processing...'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  {file.status === 'analyzed' && (
                    <div className="flex items-center space-x-2">
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                        Ready
                      </span>
                      <button className="text-blue-600 hover:text-blue-800 p-2 rounded-lg hover:bg-blue-50">
                        <Download className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                  {file.status === 'processing' && (
                    <div className="animate-spin w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full"></div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderAnalysis = () => (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Regulatory Impact Analysis</h2>
        <button
          onClick={simulateAnalysis}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl flex items-center space-x-2"
        >
          <Zap className="h-5 w-5" />
          <span>Generate Analysis</span>
        </button>
      </div>

      {analysisResults && (
        <div className="space-y-8">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-xl shadow-xl text-white p-8">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <BarChart3 className="h-6 w-6 mr-2" />
              Executive Summary
            </h3>
            <p className="text-lg leading-relaxed mb-6">{analysisResults.executiveSummary}</p>
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold">{analysisResults.complianceGap}%</div>
                <div className="text-sm opacity-80">Compliance Gap</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">{analysisResults.estimatedFines}</div>
                <div className="text-sm opacity-80">Risk Exposure</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">{analysisResults.timeToCompliance}</div>
                <div className="text-sm opacity-80">Implementation Time</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-lg border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  Critical Regulatory Changes
                </h3>
              </div>
              <div className="p-6 space-y-4">
                {analysisResults.keyChanges.map((change, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="bg-blue-500 w-6 h-6 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">{change}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg border border-gray-100">
              <div className="px-6 py-4 border-b border-gray-100">
                <h3 className="text-lg font-bold text-gray-900 flex items-center">
                  <Target className="h-5 w-5 text-purple-500 mr-2" />
                  Implementation Roadmap
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {analysisResults.impactAreas.map((area, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-gray-900">{area.area}</h4>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          area.priority === 'Critical' ? 'bg-red-100 text-red-800' :
                          area.priority === 'High' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {area.priority}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-gray-600">Timeline</p>
                          <p className="font-medium">{area.timeline}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Budget</p>
                          <p className="font-medium">{area.budget}</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Resources</p>
                          <p className="font-medium">{area.resources} FTEs</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Immediate Action Items</h3>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                <Download className="h-4 w-4 inline mr-2" />
                Export Report
              </button>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h4 className="font-semibold text-red-800 mb-2">Week 1-2</h4>
                  <ul className="text-sm text-red-700 space-y-1">
                    <li>• Update capital calculation models</li>
                    <li>• Begin stress test framework design</li>
                    <li>• Form implementation committee</li>
                  </ul>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-800 mb-2">Month 1-2</h4>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• Implement new reporting systems</li>
                    <li>• Staff training programs</li>
                    <li>• Technology infrastructure upgrades</li>
                  </ul>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-2">Month 3-6</h4>
                  <ul className="text-sm text-green-700 space-y-1">
                    <li>• Full system deployment</li>
                    <li>• Compliance testing</li>
                    <li>• Final regulatory approval</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderChat = () => (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 h-96 flex flex-col">
      <div className="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-xl">
        <h3 className="text-lg font-bold text-gray-900 flex items-center">
          <MessageCircle className="h-5 w-5 text-blue-600 mr-2" />
          Regulatory AI Assistant
        </h3>
        <p className="text-sm text-gray-600 mt-1">Ask questions about regulations with instant, cited answers</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {chatMessages.length === 0 && (
          <div className="text-center space-y-4">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
              <MessageCircle className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <p className="text-gray-700 font-medium">Ask me anything about your regulations</p>
              <p className="text-sm text-gray-500 mt-2">Try these examples:</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                "What are the new capital requirements?",
                "Explain quarterly stress testing",
                "GDPR data retention changes",
                "MiFID II implementation timeline"
              ].map((question, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentMessage(question)}
                  className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-blue-200"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}
        
        {chatMessages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-3/4 p-4 rounded-lg shadow-sm ${
                message.role === 'user'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                  : 'bg-gray-50 text-gray-800 border border-gray-200'
              }`}
            >
              <div className="prose prose-sm max-w-none">
                {message.content.split('\n').map((line, i) => (
                  <p key={i} className={`${i === 0 ? '' : 'mt-2'} ${
                    line.startsWith('**') ? 'font-semibold' : ''
                  } ${line.startsWith('•') ? 'ml-4' : ''}`}>
                    {line.replace(/\*\*/g, '')}
                  </p>
                ))}
              </div>
              {message.citations && (
                <div className={`mt-3 pt-3 border-t ${
                  message.role === 'user' ? 'border-blue-300' : 'border-gray-300'
                }`}>
                  <p className={`text-xs font-semibold ${
                    message.role === 'user' ? 'text-blue-100' : 'text-gray-600'
                  }`}>
                    📚 Sources:
                  </p>
                  {message.citations.map((citation, i) => (
                    <p key={i} className={`text-xs ${
                      message.role === 'user' ? 'text-blue-200' : 'text-gray-500'
                    } mt-1`}>
                      {citation}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      
      <div className="border-t border-gray-100 p-4 bg-gray-50 rounded-b-xl">
        <div className="flex space-x-3">
          <input
            type="text"
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleChatSubmit()}
            placeholder="Ask about capital requirements, compliance deadlines, implementation steps..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleChatSubmit}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl"
          >
            Send
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          AI responses are based on your uploaded regulatory documents
        </p>
      </div>
    </div>
  );

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'upload', label: 'Document Library', icon: Upload },
    { id: 'analysis', label: 'Impact Analysis', icon: BookOpen },
    { id: 'chat', label: 'AI Assistant', icon: MessageCircle }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-600 opacity-20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-indigo-400 to-cyan-600 opacity-20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1000ms'}}></div>
      </div>

      <header className="relative bg-white bg-opacity-80 backdrop-blur-lg shadow-lg border-b border-white border-opacity-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-3 rounded-xl shadow-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  ZenCompliance Pro
                </h1>
                <p className="text-sm text-gray-600">AI-Powered Regulatory Intelligence Platform</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                ✨ Demo Active
              </div>
              <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold">
                🔒 Enterprise Ready
              </div>
            </div>
          </div>
        </div>
      </header>

      <nav className="relative bg-white bg-opacity-60 backdrop-blur-lg border-b border-white border-opacity-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-semibold text-sm transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 transform scale-105'
                      : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${activeTab === tab.id ? 'animate-pulse' : ''}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'upload' && renderUpload()}
        {activeTab === 'analysis' && renderAnalysis()}
        {activeTab === 'chat' && renderChat()}
      </main>

      <div className="fixed bottom-8 right-8 z-50">
        <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110">
          <MessageCircle className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default ZenCompliancePro;
