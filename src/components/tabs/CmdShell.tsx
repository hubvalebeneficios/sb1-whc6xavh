import { useState } from 'react';
import { Play, Terminal } from 'lucide-react';
import toast from 'react-hot-toast';
import { cmdService } from '../../services/api';

export default function CmdShell() {
  const [command, setCommand] = useState('');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');

  const handleExecute = async () => {
    if (!command.trim()) {
      toast.error('Digite um comando');
      return;
    }

    setLoading(true);
    try {
      const data = await cmdService.executeCommand(command);
      setOutput(data.output || data.result || JSON.stringify(data, null, 2));
      toast.success('Comando executado com sucesso!');
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Erro ao executar comando';
      toast.error(errorMessage);
      setOutput(`Erro: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleExecute();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center gap-3 mb-6">
        <Terminal className="w-6 h-6 text-slate-700" />
        <h2 className="text-2xl font-bold text-slate-900">Command Shell</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Comando
          </label>
          <input
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Digite um comando... (ex: ls, pwd, whoami)"
            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all outline-none font-mono text-sm"
            disabled={loading}
          />
          <p className="mt-2 text-xs text-slate-500">
            Pressione Ctrl + Enter para executar
          </p>
        </div>

        <button
          onClick={handleExecute}
          disabled={loading}
          className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Play className="w-5 h-5" />
          {loading ? 'Executando...' : 'Executar'}
        </button>

        {output && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-3">Output</h3>
            <div className="bg-slate-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto">
              <pre className="whitespace-pre-wrap">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
