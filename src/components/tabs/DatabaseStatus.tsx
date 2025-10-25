import { useState } from 'react';
import { Server, RefreshCw, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { dbService } from '../../services/api';

type StatusType = 'idle' | 'syncing' | 'success' | 'error';

export default function DatabaseStatus() {
  const [status, setStatus] = useState<StatusType>('idle');
  const [message, setMessage] = useState('');

  const handleSync = async () => {
    setStatus('syncing');
    setMessage('');

    try {
      const data = await dbService.syncDatabase();
      setStatus('success');
      setMessage(data.message || 'Sincronização concluída com sucesso!');
      toast.success('Banco de dados sincronizado!');
    } catch (error: any) {
      setStatus('error');
      const errorMessage = error.response?.data?.message || 'Erro ao sincronizar banco de dados';
      setMessage(errorMessage);
      toast.error(errorMessage);
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'syncing':
        return <RefreshCw className="w-12 h-12 text-blue-600 animate-spin" />;
      case 'success':
        return <CheckCircle className="w-12 h-12 text-green-600" />;
      case 'error':
        return <XCircle className="w-12 h-12 text-red-600" />;
      default:
        return <AlertCircle className="w-12 h-12 text-slate-400" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'syncing':
        return 'bg-blue-50 border-blue-200';
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'error':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-slate-50 border-slate-200';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'syncing':
        return 'Sincronizando...';
      case 'success':
        return 'Sincronizado';
      case 'error':
        return 'Erro';
      default:
        return 'Aguardando sincronização';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center gap-3 mb-6">
        <Server className="w-6 h-6 text-slate-700" />
        <h2 className="text-2xl font-bold text-slate-900">Status dos Bancos</h2>
      </div>

      <div className="space-y-6">
        <div className={`border-2 rounded-lg p-8 text-center transition-all ${getStatusColor()}`}>
          <div className="flex flex-col items-center gap-4">
            {getStatusIcon()}
            <div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                {getStatusText()}
              </h3>
              {message && (
                <p className="text-sm text-slate-700">{message}</p>
              )}
            </div>
          </div>
        </div>

        <button
          onClick={handleSync}
          disabled={status === 'syncing'}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RefreshCw className={`w-5 h-5 ${status === 'syncing' ? 'animate-spin' : ''}`} />
          {status === 'syncing' ? 'Sincronizando...' : 'Sincronizar Banco de Dados'}
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <Server className="w-5 h-5 text-slate-600" />
              <h4 className="font-semibold text-slate-900">Banco Principal</h4>
            </div>
            <p className="text-sm text-slate-600">Status: Ativo</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <Server className="w-5 h-5 text-slate-600" />
              <h4 className="font-semibold text-slate-900">Banco Secundário</h4>
            </div>
            <p className="text-sm text-slate-600">Status: Ativo</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <Server className="w-5 h-5 text-slate-600" />
              <h4 className="font-semibold text-slate-900">Backup</h4>
            </div>
            <p className="text-sm text-slate-600">Status: Ativo</p>
          </div>
        </div>
      </div>
    </div>
  );
}
