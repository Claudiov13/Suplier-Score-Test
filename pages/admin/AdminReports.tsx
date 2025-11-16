
import React, { useEffect, useState } from 'react';
import Card from '../../components/Card';
import { Evaluation } from '../../types';

const AdminReports: React.FC = () => {
    const [evaluations, setEvaluations] = useState<Evaluation[]>([]);

    useEffect(() => {
        const storedEvaluations = JSON.parse(localStorage.getItem('esg-evaluations') || '[]');
        setEvaluations(storedEvaluations);
    }, []);

    return (
        <Card>
            <h2 className="text-xl font-semibold mb-4">Relatórios Gerados</h2>
             <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID Relatório</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fornecedor</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipo</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Score Total</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {evaluations.map(e => (
                            <tr key={e.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-500">{e.id}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{e.supplier_name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                     <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${e.is_free ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                                        {e.is_free ? 'Gratuito' : 'Completo'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(e.date).toLocaleString()}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-primary">{e.score_total}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default AdminReports;
