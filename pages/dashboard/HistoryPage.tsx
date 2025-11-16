
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Evaluation } from '../../types';
import Card from '../../components/Card';
import Button from '../../components/Button';

const HistoryPage: React.FC = () => {
    const [evaluations, setEvaluations] = useState<Evaluation[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        // Mock fetching data from API/localStorage
        const storedEvaluations = JSON.parse(localStorage.getItem('esg-evaluations') || '[]');
        setEvaluations(storedEvaluations.sort((a: Evaluation, b: Evaluation) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    }, []);

    const viewReport = (id: string) => {
        navigate(`/dashboard/report/${id}`);
    };

    return (
        <div>
            <h3 className="text-3xl font-medium text-gray-700">Histórico de Avaliações</h3>

            <Card className="mt-8">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fornecedor</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipo</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Framework</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
                                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Ações</span></th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {evaluations.length > 0 ? (
                                evaluations.map((e) => (
                                    <tr key={e.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{e.supplier_name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${e.is_free ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                                                {e.is_free ? 'Gratuito' : 'Completo'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(e.date).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{e.framework}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-primary">{e.score_total}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <Button size="sm" onClick={() => viewReport(e.id)}>Ver Relatório</Button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-4 text-center text-gray-500">Nenhuma avaliação encontrada.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};

export default HistoryPage;
