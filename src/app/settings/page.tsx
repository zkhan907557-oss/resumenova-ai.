'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Key, Shield, CheckCircle2, XCircle, Loader2,
  Eye, EyeOff, Sparkles, Zap, Settings, User, Bell
} from 'lucide-react';
import { useResumeStore } from '@/lib/store';
import { testAPIConnection } from '@/lib/ai';
import Navbar from '@/components/navbar';

export default function SettingsPage() {
  const { apiKeys, setApiKeys, user, isAuthenticated } = useResumeStore();
  const [openaiKey, setOpenaiKey] = useState(apiKeys.openai);
  const [geminiKey, setGeminiKey] = useState(apiKeys.gemini);
  const [showOpenai, setShowOpenai] = useState(false);
  const [showGemini, setShowGemini] = useState(false);
  const [testing, setTesting] = useState<string | null>(null);
  const [testResults, setTestResults] = useState<Record<string, { success: boolean; message: string }>>({});
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setApiKeys({ openai: openaiKey, gemini: geminiKey });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleTest = async (provider: 'openai' | 'gemini') => {
    const key = provider === 'openai' ? openaiKey : geminiKey;
    if (!key) {
      setTestResults((prev) => ({ ...prev, [provider]: { success: false, message: 'Please enter an API key first' } }));
      return;
    }
    setTesting(provider);
    const result = await testAPIConnection(provider, key);
    setTestResults((prev) => ({ ...prev, [provider]: result }));
    setTesting(null);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-24 pb-16 max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/dashboard" className="p-2 rounded-xl glass-light hover:bg-white/[0.08] transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-400" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Settings className="w-6 h-6 text-indigo-400" /> Settings
            </h1>
            <p className="text-sm text-slate-400 mt-1">Manage your API keys and preferences</p>
          </div>
        </div>

        <div className="grid gap-6">
          {/* Profile Card */}
          {isAuthenticated && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-2xl p-6"
            >
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-indigo-400" /> Profile
              </h2>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xl font-bold text-white shadow-lg shadow-indigo-500/20">
                  {user?.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <div>
                  <p className="text-white font-medium">{user?.name || 'User'}</p>
                  <p className="text-sm text-slate-400">{user?.email || 'user@example.com'}</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* API Keys */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-2xl p-6"
          >
            <h2 className="text-lg font-semibold text-white mb-1 flex items-center gap-2">
              <Key className="w-5 h-5 text-amber-400" /> API Keys
            </h2>
            <p className="text-sm text-slate-400 mb-6">
              Enter your API keys to enable AI-powered features. Keys are stored locally in your browser.
            </p>

            <div className="space-y-6">
              {/* OpenAI */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" /> OpenAI API Key
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type={showOpenai ? 'text' : 'password'}
                      placeholder="sk-..."
                      value={openaiKey}
                      onChange={(e) => setOpenaiKey(e.target.value)}
                      className="input-premium pr-10 font-mono text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowOpenai(!showOpenai)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                    >
                      {showOpenai ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <button
                    onClick={() => handleTest('openai')}
                    disabled={testing === 'openai'}
                    className="px-4 py-2 rounded-xl glass-light text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.08] transition-all disabled:opacity-50 whitespace-nowrap"
                  >
                    {testing === 'openai' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Test'}
                  </button>
                </div>
                {testResults.openai && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-2 flex items-center gap-2 text-xs ${testResults.openai.success ? 'text-emerald-400' : 'text-red-400'}`}
                  >
                    {testResults.openai.success ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                    {testResults.openai.message}
                  </motion.div>
                )}
              </div>

              {/* Gemini */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
                  <Zap className="w-4 h-4 text-blue-400" /> Google Gemini API Key
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type={showGemini ? 'text' : 'password'}
                      placeholder="AIza..."
                      value={geminiKey}
                      onChange={(e) => setGeminiKey(e.target.value)}
                      className="input-premium pr-10 font-mono text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowGemini(!showGemini)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                    >
                      {showGemini ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <button
                    onClick={() => handleTest('gemini')}
                    disabled={testing === 'gemini'}
                    className="px-4 py-2 rounded-xl glass-light text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.08] transition-all disabled:opacity-50 whitespace-nowrap"
                  >
                    {testing === 'gemini' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Test'}
                  </button>
                </div>
                {testResults.gemini && (
                  <motion.div
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-2 flex items-center gap-2 text-xs ${testResults.gemini.success ? 'text-emerald-400' : 'text-red-400'}`}
                  >
                    {testResults.gemini.success ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                    {testResults.gemini.message}
                  </motion.div>
                )}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Shield className="w-3.5 h-3.5" /> Keys are stored only in your browser
              </div>
              <button onClick={handleSave} className="btn-premium text-sm px-6 py-2.5 flex items-center gap-2">
                {saved ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" /> Saved!
                  </>
                ) : (
                  'Save Keys'
                )}
              </button>
            </div>
          </motion.div>

          {/* Preferences */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-2xl p-6"
          >
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Bell className="w-5 h-5 text-purple-400" /> Preferences
            </h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.02] transition-colors cursor-pointer">
                <span className="text-sm text-slate-300">Auto-save resumes</span>
                <div className="w-10 h-6 rounded-full bg-indigo-500/30 flex items-center p-0.5">
                  <div className="w-5 h-5 rounded-full bg-indigo-400 shadow-lg transform translate-x-4 transition-transform" />
                </div>
              </label>
              <label className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.02] transition-colors cursor-pointer">
                <span className="text-sm text-slate-300">Show AI tips</span>
                <div className="w-10 h-6 rounded-full bg-indigo-500/30 flex items-center p-0.5">
                  <div className="w-5 h-5 rounded-full bg-indigo-400 shadow-lg transform translate-x-4 transition-transform" />
                </div>
              </label>
              <label className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.02] transition-colors cursor-pointer">
                <span className="text-sm text-slate-300">Dark mode</span>
                <div className="w-10 h-6 rounded-full bg-indigo-500/30 flex items-center p-0.5">
                  <div className="w-5 h-5 rounded-full bg-indigo-400 shadow-lg transform translate-x-4 transition-transform" />
                </div>
              </label>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
