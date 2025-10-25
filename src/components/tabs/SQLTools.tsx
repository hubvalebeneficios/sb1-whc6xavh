import { useState } from 'react';
import { Play, Database } from 'lucide-react';
import toast from 'react-hot-toast';
import { dbService } from '../../services/api';

interface QueryResult {
  columns: string[];
  rows: any[];
}

export default function SQLTools() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<QueryResult | null>(null);

  const handleExecute = async () => {
    if (!query.trim()) {
      toast.error('Digite uma query SQL');
      return;
    }

    setLoading(true);
    try {
      const data = await dbService.executeQuery(query);
      setResult(data);
      toast.success('Query executada com sucesso!');
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Erro ao executar query';
      toast.error(errorMessage);
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center gap-3 mb-6">
        <Database className="w-6 h-6 text-slate-700" />
        <h2 className="text-2xl font-bold text-slate-900">SQL Tools</h2>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Query SQL
          </label>
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Digite sua query SQL... (ex: SELECT * FROM users LIMIT 10)"
            className="w-full h-48 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition-all outline-none font-mono text-sm resize-none"
            disabled={loading}
          />
        </div>

        <button
          onClick={handleExecute}
          disabled={loading}
          className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Play className="w-5 h-5" />
          {loading ? 'Executando...' : 'Executar'}
        </button>

        {result && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-3">Resultados</h3>
            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    {result.columns.map((column, index) => (
                      <th
                        key={index}
                        className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase tracking-wider"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {result.rows.map((row, rowIndex) => (
                    <tr key={rowIndex} className="hover:bg-slate-50 transition-colors">
                      {result.columns.map((column, colIndex) => (
                        <td
                          key={colIndex}
                          className="px-6 py-4 whitespace-nowrap text-sm text-slate-900"
                        >
                          {row[column] !== null && row[column] !== undefined
                            ? String(row[column])
                            : 'NULL'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              {result.rows.length} {result.rows.length === 1 ? 'linha' : 'linhas'} retornadas
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
