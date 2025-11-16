
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Evaluation } from '../../types';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { generatePdfFromElement } from '../../utils/pdfGenerator';

const ScoreDonut: React.FC<{ score: number; label: string; size?: number }> = ({ score, label, size = 120 }) => {
    const radius = size * 0.4;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    let color = 'text-green-500';
    if (score < 40) color = 'text-red-500';
    else if (score < 70) color = 'text-yellow-500';

    return (
        <div className="flex flex-col items-center">
            <svg width={size} height={size} className="-rotate-90">
                <circle
                    className="text-gray-200"
                    strokeWidth="10"
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx={size/2}
                    cy={size/2}
                />
                <circle
                    className={color}
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r={radius}
                    cx={size/2}
                    cy={size/2}
                />
            </svg>
            <span className="text-2xl font-bold -mt-20" style={{marginTop: `-${size/2 + 10}px`}}>{score}</span>
            <span className="mt-1 text-sm font-semibold text-gray-600">{label}</span>
        </div>
    );
};

const ReportViewPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
    const [isExporting, setIsExporting] = useState(false);

    useEffect(() => {
        const storedEvaluations = JSON.parse(localStorage.getItem('esg-evaluations') || '[]');
        const found = storedEvaluations.find((e: Evaluation) => e.id === id);
        setEvaluation(found || null);
    }, [id]);

    const handleExportPdf = async () => {
        setIsExporting(true);
        await generatePdfFromElement('report-content', `Relatorio_ESG_${evaluation?.supplier_name.replace(' ', '_')}`);
        setIsExporting(false);
    };

    if (!evaluation) {
        return <Card>Relatório não encontrado.</Card>;
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-3xl font-medium text-gray-700">Relatório ESG</h3>
                <Button onClick={handleExportPdf} isLoading={isExporting}>
                    {isExporting ? 'Exportando...' : 'Exportar para PDF'}
                </Button>
            </div>
            
            <div id="report-content" className="bg-white p-8">
                <header className="mb-8 pb-4 border-b">
                    <h1 className="text-4xl font-bold text-primary">Relatório de Avaliação ESG</h1>
                    <h2 className="text-2xl text-secondary mt-2">Fornecedor: {evaluation.supplier_name}</h2>
                    <p className="text-gray-500">Data da Avaliação: {new Date(evaluation.date).toLocaleDateString()}</p>
                    <p className="text-gray-500">Framework: {evaluation.framework}</p>
                </header>

                <section>
                    <h3 className="text-2xl font-semibold text-gray-800 mb-6">Score Geral e por Dimensão</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-center text-center">
                        <div className="md:col-span-2 lg:col-span-1">
                            <ScoreDonut score={evaluation.score_total} label="Score Total" size={160} />
                        </div>
                        <ScoreDonut score={evaluation.score_e} label="Ambiental (E)" />
                        <ScoreDonut score={evaluation.score_s} label="Social (S)" />
                        <ScoreDonut score={evaluation.score_g} label="Governança (G)" />
                    </div>
                </section>
                
                {!evaluation.is_free && (
                     <section className="mt-12">
                        <h3 className="text-2xl font-semibold text-gray-800 mb-4">Pontos de Atenção</h3>
                        <ul className="list-disc list-inside space-y-2 text-gray-700 bg-red-50 p-4 rounded-md">
                            {evaluation.attention_points?.map((point, i) => <li key={i}>{point}</li>)}
                        </ul>
                    </section>
                )}

                <section className="mt-12">
                    <h3 className="text-2xl font-semibold text-gray-800 mb-4">Recomendações</h3>
                     <ul className="list-disc list-inside space-y-2 text-gray-700 bg-green-50 p-4 rounded-md">
                        {evaluation.recommendations?.map((rec, i) => <li key={i}>{rec}</li>)}
                    </ul>
                </section>
                
                 {!evaluation.is_free && (
                     <section className="mt-12">
                        <h3 className="text-2xl font-semibold text-gray-800 mb-4">Benchmark (Simulado)</h3>
                        <p className="text-gray-600">Comparação do score total do fornecedor com a média do setor (valor fixo para demonstração).</p>
                        <div className="w-full bg-gray-200 rounded-full h-6 mt-4">
                            <div className="bg-primary h-6 rounded-full flex items-center justify-center text-white text-sm" style={{ width: `${evaluation.score_total}%` }}>
                                {evaluation.supplier_name}: {evaluation.score_total}
                            </div>
                        </div>
                         <div className="w-full bg-gray-200 rounded-full h-6 mt-2">
                            <div className="bg-secondary h-6 rounded-full flex items-center justify-center text-white text-sm" style={{ width: '65%' }}>
                                Média do Setor: 65
                            </div>
                        </div>
                    </section>
                 )}

            </div>
        </div>
    );
};

export default ReportViewPage;
