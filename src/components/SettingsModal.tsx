'use client';

import React, { useState } from 'react';
import { useFlashcardStore } from '../store/useFlashcardStore';
import { X, ShieldCheck, Globe, Cpu, Zap } from 'lucide-react';
import { AIProvider } from '../types';

const PROVIDERS = [
  { id: 'openai', name: 'OpenAI', icon: Zap, defaultModel: 'gpt-4-turbo-preview' },
  { id: 'anthropic', name: 'Anthropic', icon: ShieldCheck, defaultModel: 'claude-3-5-sonnet-20240620' },
  { id: 'deepseek', name: 'DeepSeek', icon: Zap, defaultModel: 'deepseek-chat' },
  { id: 'openrouter', name: 'OpenRouter', icon: Globe, defaultModel: 'anthropic/claude-3.5-sonnet' },
  { id: 'groq', name: 'Groq (Fast)', icon: Zap, defaultModel: 'llama3-70b-8192' },
  { id: 'ollama', name: 'Ollama (Local)', icon: Cpu, defaultModel: 'llama3' },
  { id: 'custom', name: 'Custom AI', icon: Globe, defaultModel: '' },
];

export const SettingsModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { settings, updateSettings } = useFlashcardStore();
  const [provider, setProvider] = useState<AIProvider>(settings?.provider || 'openai');
  const [apiKey, setApiKey] = useState(settings?.apiKey || '');
  const [model, setModel] = useState(settings?.model || '');
  const [baseUrl, setBaseUrl] = useState(settings?.baseUrl || '');

  if (!isOpen) return null;

  const handleSave = () => {
    updateSettings({
      provider,
      apiKey,
      model: model || PROVIDERS.find(p => p.id === provider)?.defaultModel || '',
      baseUrl,
      defaultCardCount: settings?.defaultCardCount || 10,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4">
      <div className="w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 px-6 py-4">
          <h2 className="text-xl font-black tracking-tight">AI Engine Settings</h2>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="max-h-[80vh] overflow-y-auto p-6 space-y-8">
          {/* Provider Selection */}
          <div>
            <label className="mb-4 block text-sm font-bold uppercase tracking-widest text-zinc-500">Select Provider</label>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {PROVIDERS.map((p) => {
                const Icon = p.icon;
                return (
                  <button
                    key={p.id}
                    onClick={() => {
                      setProvider(p.id as AIProvider);
                      setModel(p.defaultModel);
                      if (p.id === 'ollama') setBaseUrl('http://localhost:11434');
                      else if (p.id === 'deepseek') setBaseUrl('https://api.deepseek.com');
                      else if (p.id === 'openrouter') setBaseUrl('https://openrouter.ai/api/v1');
                      else setBaseUrl('');
                    }}
                    className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 p-4 transition-all ${
                      provider === p.id 
                        ? 'border-blue-600 bg-blue-50 text-blue-600 dark:bg-blue-900/10' 
                        : 'border-zinc-100 bg-zinc-50 hover:border-zinc-200 dark:border-zinc-800 dark:bg-zinc-900/50'
                    }`}
                  >
                    <Icon size={24} />
                    <span className="text-xs font-bold">{p.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            {provider !== 'ollama' && (
              <div>
                <label className="mb-1 block text-sm font-bold">API Key</label>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder={`Enter your ${provider} key`}
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 outline-none focus:ring-2 focus:ring-blue-600 dark:border-zinc-800 dark:bg-zinc-950"
                />
              </div>
            )}

            {['ollama', 'deepseek', 'openrouter', 'custom'].includes(provider) && (
              <div>
                <label className="mb-1 block text-sm font-bold">Base URL</label>
                <input
                  type="text"
                  value={baseUrl}
                  onChange={(e) => setBaseUrl(e.target.value)}
                  placeholder="e.g. http://localhost:11434 or https://api.deepseek.com"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 outline-none focus:ring-2 focus:ring-blue-600 dark:border-zinc-800 dark:bg-zinc-950"
                />
              </div>
            )}

            <div>
              <label className="mb-1 block text-sm font-bold">Model Name</label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="e.g. gpt-4, claude-3, llama3..."
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-3 outline-none focus:ring-2 focus:ring-blue-600 dark:border-zinc-800 dark:bg-zinc-950"
              />
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-800/50">
            <ShieldCheck className="mt-1 shrink-0 text-blue-600" size={18} />
            <p className="text-xs leading-relaxed text-zinc-500">
              <strong>Secure Proxy Architecture:</strong> Your API keys are used on the server-side to prevent exposure in client-side network headers. No data is logged or stored by the server.
            </p>
          </div>
        </div>

        <div className="border-t border-zinc-100 dark:border-zinc-800 p-6">
          <button
            onClick={handleSave}
            className="w-full rounded-2xl bg-zinc-900 py-4 font-black text-white transition-all hover:bg-black dark:bg-blue-600 dark:hover:bg-blue-700 shadow-lg"
          >
            Save Engine Configuration
          </button>
        </div>
      </div>
    </div>
  );
};
