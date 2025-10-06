import React, { useState, useEffect } from 'react';
import { GitBranch, Plus, Settings, Play, Save, Trash2, ChevronRight, Database, Code, AlertCircle, CheckCircle, Loader, Link2, Webhook, Key, Shield, TestTube, Eye, EyeOff, Copy, X, Clock, RefreshCw, Zap, FileCode, Calendar, AlertTriangle, Info } from 'lucide-react';
import ToolTemplate from './ToolTemplate';

const ApiConnector: React.FC = () => {
  const [connectors, setConnectors] = useState([]);
  const [activeConnector, setActiveConnector] = useState(null);
  const [testResponse, setTestResponse] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showTestPanel, setShowTestPanel] = useState(false);
  const [fieldMappings, setFieldMappings] = useState([]);
  const [webhooks, setWebhooks] = useState([]);
  const [rateLimits, setRateLimits] = useState({ enabled: false, requests: 100, window: 60 });
  const [retryConfig, setRetryConfig] = useState({ enabled: true, maxRetries: 3, backoff: 'exponential' });
  const [transformScript, setTransformScript] = useState('');
  const [showScheduler, setShowScheduler] = useState(false);
  const [schedule, setSchedule] = useState({ enabled: false, frequency: 'hourly', time: '' });

  const authMethods = [
    { id: 'api_key', name: 'API Key', icon: Key },
    { id: 'oauth2', name: 'OAuth 2.0', icon: Shield },
    { id: 'basic', name: 'Basic Auth', icon: Key },
    { id: 'bearer', name: 'Bearer Token', icon: Shield }
  ];

  const httpMethods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

  const dataModels = [
    'alerts', 'vulnerabilities', 'assets', 'incidents', 
    'users', 'policies', 'compliance', 'threats'
  ];

  const createNewConnector = () => {
    const newConnector = {
      id: Date.now(),
      name: 'New API Connector',
      baseUrl: '',
      authMethod: 'api_key',
      authConfig: {},
      endpoints: [],
      webhooks: [],
      mappings: [],
      status: 'draft',
      created: new Date().toISOString(),
      modified: new Date().toISOString()
    };
    setConnectors([...connectors, newConnector]);
    setActiveConnector(newConnector);
  };

  const updateConnector = (updates) => {
    const updated = { 
      ...activeConnector, 
      ...updates, 
      modified: new Date().toISOString() 
    };
    setActiveConnector(updated);
    setConnectors(connectors.map(c => c.id === updated.id ? updated : c));
  };

  const addEndpoint = () => {
    const newEndpoint = {
      id: Date.now(),
      name: 'New Endpoint',
      method: 'GET',
      path: '/api/endpoint',
      description: '',
      parameters: [],
      headers: [],
      body: '',
      response: {
        model: 'alerts',
        mapping: []
      }
    };
    updateConnector({
      endpoints: [...(activeConnector.endpoints || []), newEndpoint]
    });
  };

  const updateEndpoint = (endpointId, updates) => {
    const updatedEndpoints = activeConnector.endpoints.map(ep =>
      ep.id === endpointId ? { ...ep, ...updates } : ep
    );
    updateConnector({ endpoints: updatedEndpoints });
  };

  const testConnection = async () => {
    setIsLoading(true);
    setShowTestPanel(true);
    
    // Simulate API test
    setTimeout(() => {
      setTestResponse({
        status: 200,
        statusText: 'OK',
        headers: {
          'Content-Type': 'application/json',
          'X-Rate-Limit': '100'
        },
        data: {
          success: true,
          message: 'Connection successful',
          timestamp: new Date().toISOString(),
          sample_data: [
            { id: 1, type: 'alert', severity: 'high' },
            { id: 2, type: 'alert', severity: 'medium' }
          ]
        }
      });
      setIsLoading(false);
    }, 1500);
  };

  const saveConnector = async () => {
    setIsLoading(true);
    // Simulate save to Supabase
    setTimeout(() => {
      updateConnector({ status: 'active' });
      setIsLoading(false);
    }, 1000);
  };

  const AuthConfigPanel = ({ connector }) => {
    const [showSecret, setShowSecret] = useState(false);

    return (
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 mb-3">Authentication Configuration</h4>
        
        <div className="space-y-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Authentication Method</label>
            <select
              value={connector.authMethod}
              onChange={(e) => updateConnector({ authMethod: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            >
              {authMethods.map(method => (
                <option key={method.id} value={method.id}>{method.name}</option>
              ))}
            </select>
          </div>

          {connector.authMethod === 'api_key' && (
            <>
              <div>
                <label className="block text-sm text-gray-600 mb-1">API Key Header Name</label>
                <input
                  type="text"
                  placeholder="X-API-Key"
                  value={connector.authConfig.headerName || ''}
                  onChange={(e) => updateConnector({
                    authConfig: { ...connector.authConfig, headerName: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">API Key Value</label>
                <div className="relative">
                  <input
                    type={showSecret ? "text" : "password"}
                    placeholder="Enter your API key"
                    value={connector.authConfig.apiKey || ''}
                    onChange={(e) => updateConnector({
                      authConfig: { ...connector.authConfig, apiKey: e.target.value }
                    })}
                    className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
                  />
                  <button
                    onClick={() => setShowSecret(!showSecret)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </>
          )}

          {connector.authMethod === 'oauth2' && (
            <>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Client ID</label>
                <input
                  type="text"
                  value={connector.authConfig.clientId || ''}
                  onChange={(e) => updateConnector({
                    authConfig: { ...connector.authConfig, clientId: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Client Secret</label>
                <input
                  type="password"
                  value={connector.authConfig.clientSecret || ''}
                  onChange={(e) => updateConnector({
                    authConfig: { ...connector.authConfig, clientSecret: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Authorization URL</label>
                <input
                  type="url"
                  value={connector.authConfig.authUrl || ''}
                  onChange={(e) => updateConnector({
                    authConfig: { ...connector.authConfig, authUrl: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Token URL</label>
                <input
                  type="url"
                  value={connector.authConfig.tokenUrl || ''}
                  onChange={(e) => updateConnector({
                    authConfig: { ...connector.authConfig, tokenUrl: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
                />
              </div>
            </>
          )}

          {connector.authMethod === 'basic' && (
            <>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Username</label>
                <input
                  type="text"
                  value={connector.authConfig.username || ''}
                  onChange={(e) => updateConnector({
                    authConfig: { ...connector.authConfig, username: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Password</label>
                <input
                  type="password"
                  value={connector.authConfig.password || ''}
                  onChange={(e) => updateConnector({
                    authConfig: { ...connector.authConfig, password: e.target.value }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
                />
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  const EndpointEditor = ({ endpoint }) => {
    const [showAdvanced, setShowAdvanced] = useState(false);

    return (
      <div className="border border-gray-200 rounded-lg p-4 mb-3 bg-white">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <input
              type="text"
              value={endpoint.name}
              onChange={(e) => updateEndpoint(endpoint.id, { name: e.target.value })}
              className="text-lg font-medium bg-transparent border-b border-transparent hover:border-gray-300 focus:border-cyan-500 focus:outline-none px-1"
            />
          </div>
          <button
            onClick={() => {
              const filtered = activeConnector.endpoints.filter(ep => ep.id !== endpoint.id);
              updateConnector({ endpoints: filtered });
            }}
            className="text-gray-400 hover:text-red-500 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Method</label>
            <select
              value={endpoint.method}
              onChange={(e) => updateEndpoint(endpoint.id, { method: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
            >
              {httpMethods.map(method => (
                <option key={method} value={method}>{method}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Path</label>
            <input
              type="text"
              value={endpoint.path}
              onChange={(e) => updateEndpoint(endpoint.id, { path: e.target.value })}
              placeholder="/api/endpoint"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="block text-sm text-gray-600 mb-1">Data Model Mapping</label>
          <select
            value={endpoint.response?.model || ''}
            onChange={(e) => updateEndpoint(endpoint.id, {
              response: { ...endpoint.response, model: e.target.value }
            })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
          >
            <option value="">Select target data model</option>
            {dataModels.map(model => (
              <option key={model} value={model}>{model.charAt(0).toUpperCase() + model.slice(1)}</option>
            ))}
          </select>
        </div>

        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-sm text-cyan-600 hover:text-cyan-700 flex items-center gap-1"
        >
          <ChevronRight className={`w-4 h-4 transition-transform ${showAdvanced ? 'rotate-90' : ''}`} />
          Advanced Settings
        </button>

        {showAdvanced && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="mb-3">
              <label className="block text-sm text-gray-600 mb-1">Headers</label>
              <textarea
                placeholder='{"Content-Type": "application/json"}'
                value={endpoint.headers ? JSON.stringify(endpoint.headers) : ''}
                onChange={(e) => {
                  try {
                    const headers = JSON.parse(e.target.value);
                    updateEndpoint(endpoint.id, { headers });
                  } catch (err) {
                    // Invalid JSON, just store the string
                  }
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 font-mono text-sm"
                rows={2}
              />
            </div>
            
            {['POST', 'PUT', 'PATCH'].includes(endpoint.method) && (
              <div>
                <label className="block text-sm text-gray-600 mb-1">Request Body Template</label>
                <textarea
                  placeholder="JSON body template"
                  value={endpoint.body || ''}
                  onChange={(e) => updateEndpoint(endpoint.id, { body: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 font-mono text-sm"
                  rows={3}
                />
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const WebhookConfig = () => {
    const [newWebhook, setNewWebhook] = useState({ event: '', url: '' });

    const addWebhook = () => {
      if (newWebhook.event && newWebhook.url) {
        const webhook = { ...newWebhook, id: Date.now(), active: true };
        updateConnector({
          webhooks: [...(activeConnector.webhooks || []), webhook]
        });
        setNewWebhook({ event: '', url: '' });
      }
    };

    return (
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
          <Webhook className="w-4 h-4" />
          Webhook Configuration
        </h4>

        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Event name"
              value={newWebhook.event}
              onChange={(e) => setNewWebhook({ ...newWebhook, event: e.target.value })}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
            />
            <input
              type="url"
              placeholder="Webhook URL"
              value={newWebhook.url}
              onChange={(e) => setNewWebhook({ ...newWebhook, url: e.target.value })}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
            />
            <button
              onClick={addWebhook}
              className="px-3 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {activeConnector.webhooks?.map(webhook => (
            <div key={webhook.id} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    const updated = activeConnector.webhooks.map(w =>
                      w.id === webhook.id ? { ...w, active: !w.active } : w
                    );
                    updateConnector({ webhooks: updated });
                  }}
                  className={`w-5 h-5 rounded ${webhook.active ? 'bg-green-500' : 'bg-gray-300'}`}
                >
                  {webhook.active && <CheckCircle className="w-5 h-5 text-white" />}
                </button>
                <div>
                  <div className="font-medium text-sm">{webhook.event}</div>
                  <div className="text-xs text-gray-500">{webhook.url}</div>
                </div>
              </div>
              <button
                onClick={() => {
                  const filtered = activeConnector.webhooks.filter(w => w.id !== webhook.id);
                  updateConnector({ webhooks: filtered });
                }}
                className="text-gray-400 hover:text-red-500"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const TestPanel = () => {
    if (!showTestPanel) return null;

    return (
      <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl z-50 flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold">Test Results</h3>
          <button
            onClick={() => setShowTestPanel(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-4">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <Loader className="w-8 h-8 animate-spin text-cyan-600" />
            </div>
          ) : testResponse ? (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="font-medium text-green-800">
                    {testResponse.status} {testResponse.statusText}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-700 mb-2">Response Headers</h4>
                <div className="bg-gray-50 rounded-lg p-3 text-sm font-mono">
                  {Object.entries(testResponse.headers).map(([key, value]) => (
                    <div key={key} className="flex gap-2">
                      <span className="text-gray-600">{key}:</span>
                      <span className="text-gray-800">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-700 mb-2">Response Body</h4>
                <pre className="bg-gray-50 rounded-lg p-3 text-sm overflow-x-auto">
                  {JSON.stringify(testResponse.data, null, 2)}
                </pre>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <h4 className="font-medium text-blue-800 mb-1">Mapping Preview</h4>
                <p className="text-sm text-blue-700">
                  {testResponse.data.sample_data?.length} records ready to map to your data model
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    );
  };

  return (
    <ToolTemplate
      title="API Connector Studio"
      description="Build custom integrations with your security tools using our visual API builder"
      icon={<GitBranch className="h-8 w-8 text-indigo-600" />}
      toolId="api-connector"
    >
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-12 gap-6">
            {/* Sidebar - Connector List */}
            <div className="col-span-3">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                  <h2 className="font-semibold text-gray-900">Connectors</h2>
                  <button
                    onClick={createNewConnector}
                    className="text-cyan-600 hover:text-cyan-700"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-2">
                  {connectors.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-8">
                      No connectors yet. Create your first one!
                    </p>
                  ) : (
                    connectors.map(connector => (
                      <button
                        key={connector.id}
                        onClick={() => setActiveConnector(connector)}
                        className={`w-full text-left px-3 py-2 rounded-lg mb-1 transition-colors ${
                          activeConnector?.id === connector.id
                            ? 'bg-cyan-50 text-cyan-700'
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <div className="font-medium">{connector.name}</div>
                        <div className="text-xs text-gray-500">{connector.baseUrl || 'Not configured'}</div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-xs px-2 py-0.5 rounded-full ${
                            connector.status === 'active' 
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-600'
                          }`}>
                            {connector.status}
                          </span>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="col-span-9">
              {activeConnector ? (
                <div className="space-y-6">
                  {/* Basic Configuration */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Configuration</h3>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Connector Name
                        </label>
                        <input
                          type="text"
                          value={activeConnector.name}
                          onChange={(e) => updateConnector({ name: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Base URL
                        </label>
                        <input
                          type="url"
                          value={activeConnector.baseUrl}
                          onChange={(e) => updateConnector({ baseUrl: e.target.value })}
                          placeholder="https://api.example.com"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <AuthConfigPanel connector={activeConnector} />
                  </div>

                  {/* Endpoints */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">API Endpoints</h3>
                      <button
                        onClick={addEndpoint}
                        className="flex items-center gap-2 px-3 py-1.5 text-sm bg-cyan-600 text-white rounded-lg hover:bg-cyan-700"
                      >
                        <Plus className="w-4 h-4" />
                        Add Endpoint
                      </button>
                    </div>

                    {activeConnector.endpoints?.length === 0 ? (
                      <p className="text-gray-500 text-center py-8">
                        No endpoints configured. Add your first endpoint to start building the integration.
                      </p>
                    ) : (
                      activeConnector.endpoints?.map(endpoint => (
                        <EndpointEditor key={endpoint.id} endpoint={endpoint} />
                      ))
                    )}
                  </div>

                  {/* Webhooks */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <WebhookConfig />
                  </div>

                  {/* Advanced Configuration */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Advanced Configuration</h3>
                    
                    <div className="space-y-4">
                      {/* Rate Limiting */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4" />
                            Rate Limiting
                          </h4>
                          <label className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={rateLimits.enabled}
                              onChange={(e) => setRateLimits({ ...rateLimits, enabled: e.target.checked })}
                              className="rounded text-cyan-600"
                            />
                            <span className="text-sm text-gray-600">Enable</span>
                          </label>
                        </div>
                        
                        {rateLimits.enabled && (
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs text-gray-600 mb-1">Max Requests</label>
                              <input
                                type="number"
                                value={rateLimits.requests}
                                onChange={(e) => setRateLimits({ ...rateLimits, requests: parseInt(e.target.value) })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
                              />
                            </div>
                            <div>
                              <label className="block text-xs text-gray-600 mb-1">Time Window (seconds)</label>
                              <input
                                type="number"
                                value={rateLimits.window}
                                onChange={(e) => setRateLimits({ ...rateLimits, window: parseInt(e.target.value) })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Retry Configuration */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <RefreshCw className="w-4 h-4" />
                            Retry Configuration
                          </h4>
                          <label className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={retryConfig.enabled}
                              onChange={(e) => setRetryConfig({ ...retryConfig, enabled: e.target.checked })}
                              className="rounded text-cyan-600"
                            />
                            <span className="text-sm text-gray-600">Enable</span>
                          </label>
                        </div>
                        
                        {retryConfig.enabled && (
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs text-gray-600 mb-1">Max Retries</label>
                              <input
                                type="number"
                                value={retryConfig.maxRetries}
                                onChange={(e) => setRetryConfig({ ...retryConfig, maxRetries: parseInt(e.target.value) })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
                              />
                            </div>
                            <div>
                              <label className="block text-xs text-gray-600 mb-1">Backoff Strategy</label>
                              <select
                                value={retryConfig.backoff}
                                onChange={(e) => setRetryConfig({ ...retryConfig, backoff: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
                              >
                                <option value="linear">Linear</option>
                                <option value="exponential">Exponential</option>
                                <option value="fixed">Fixed Delay</option>
                              </select>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Scheduler */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            Scheduled Sync
                          </h4>
                          <label className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={schedule.enabled}
                              onChange={(e) => setSchedule({ ...schedule, enabled: e.target.checked })}
                              className="rounded text-cyan-600"
                            />
                            <span className="text-sm text-gray-600">Enable</span>
                          </label>
                        </div>
                        
                        {schedule.enabled && (
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-xs text-gray-600 mb-1">Frequency</label>
                              <select
                                value={schedule.frequency}
                                onChange={(e) => setSchedule({ ...schedule, frequency: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
                              >
                                <option value="realtime">Real-time</option>
                                <option value="5min">Every 5 minutes</option>
                                <option value="15min">Every 15 minutes</option>
                                <option value="hourly">Hourly</option>
                                <option value="daily">Daily</option>
                                <option value="weekly">Weekly</option>
                              </select>
                            </div>
                            {schedule.frequency === 'daily' && (
                              <div>
                                <label className="block text-xs text-gray-600 mb-1">Time</label>
                                <input
                                  type="time"
                                  value={schedule.time}
                                  onChange={(e) => setSchedule({ ...schedule, time: e.target.value })}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
                                />
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Custom Transform Script */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
                          <FileCode className="w-4 h-4" />
                          Response Transform Script
                        </h4>
                        <textarea
                          placeholder="// Optional JavaScript to transform API responses
// Available variables: response, headers, status
// Example: return response.data.items.map(item => ({ ...item, source: 'api' }))"
                          value={transformScript}
                          onChange={(e) => setTransformScript(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 font-mono text-sm"
                          rows={4}
                        />
                        <p className="text-xs text-gray-500 mt-2">
                          Write JavaScript to transform API responses before mapping to data models
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">Test & Deploy</h3>
                        <p className="text-sm text-gray-600 mt-1">
                          Test your connector configuration before saving
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={testConnection}
                          disabled={isLoading}
                          className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50"
                        >
                          <TestTube className="w-4 h-4" />
                          Test Connection
                        </button>
                        <button
                          onClick={saveConnector}
                          disabled={isLoading}
                          className="flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 disabled:opacity-50"
                        >
                          {isLoading ? (
                            <Loader className="w-4 h-4 animate-spin" />
                          ) : (
                            <Save className="w-4 h-4" />
                          )}
                          Save Connector
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12">
                  <div className="text-center">
                    <Link2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Select or create a connector
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Build visual API integrations to connect your security tools with CyberCaution
                    </p>
                    <button
                      onClick={createNewConnector}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700"
                    >
                      <Plus className="w-4 h-4" />
                      Create Your First Connector
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Test Panel */}
        <TestPanel />
      </div>
    </ToolTemplate>
  );
};

export default ApiConnector;