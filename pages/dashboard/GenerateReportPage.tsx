
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Framework, Answer, Question as QuestionType } from '../../types';
import { getQuestions } from '../../constants';
import { generateEsgRecommendations } from '../../services/geminiService';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Modal from '../../components/Modal';

// MOCK LOCALSTORAGE DB
const saveEvaluation = (evaluation: any) => {
    const evaluations = JSON.parse(localStorage.getItem('esg-evaluations') || '[]');
    evaluations.push(evaluation);
    localStorage.setItem('esg-evaluations', JSON.stringify(evaluations));
};


const Question: React.FC<{ question: QuestionType, value: number, onChange: (value: number) => void }> = ({ question, value, onChange }) => {
    const options = [
        { value: 1, label: 'Não implementado', color: 'bg-red-200' },
        { value: 2, label: 'Planejado', color: 'bg-orange-200' },
        { value: 3, label: 'Parcialmente implementado', color: 'bg-yellow-200' },
        { value: 4, label: 'Totalmente implementado', color: 'bg-blue-200' },
        { value: 5, label: 'Supera as expectativas', color: 'bg-green-200' },
    ];
    return (
        <div className="py-4 border-b">
            <p className="font-medium text-gray-800">{question.text}</p>
            <div className="mt-3 flex flex-wrap gap-2">
                {options.map(opt => (
                    <button
                        key={opt.value}
                        type="button"
                        onClick={() => onChange(opt.value)}
                        className={`px-3 py-1 text-sm rounded-full transition-transform transform hover:scale-105 ${value === opt.value ? `${opt.color} text-gray-900 font-bold ring-2 ring-primary` : 'bg-gray-100 text-gray-700'}`}
                    >
                        {opt.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

const GenerateReportPage: React.FC = () => {
    const { user, updateUser } = useAuth();
    const navigate = useNavigate();
    
    const canGenerateFree = user && !user.has_free_report;
    const canGeneratePaid = user && (user.subscription === 'basic' && (user.reports_left_this_month ?? 0) > 0);
    const mustBuy = user && user.subscription === 'none' && user.has_free_report;

    const [step, setStep] = useState(1);
    const [supplierName, setSupplierName] = useState('');
    const [framework, setFramework] = useState<Framework>(Framework.GRI_SASB);
    const [reportType, setReportType] = useState<'free' | 'paid' | null>(null);
    const [answers, setAnswers] = useState<Answer[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);

    const questions = useMemo(() => {
        if (!reportType) return [];
        return getQuestions(framework, reportType === 'free');
    }, [framework, reportType]);

    const handleAnswerChange = (questionId: string, value: number) => {
        setAnswers(prev => {
            const existing = prev.find(a => a.questionId === questionId);
            if (existing) {
                return prev.map(a => a.questionId === questionId ? { ...a, value } : a);
            }
            return [...prev, { questionId, value }];
        });
    };

    const startReport = (type: 'free' | 'paid') => {
        if (mustBuy && type === 'paid') {
            setPaymentModalOpen(true);
            return;
        }
        setReportType(type);
        setStep(2);
    };

    const calculateScore = (currentAnswers: Answer[], questionSet: QuestionType[]) => {
        const totalPossible = questionSet.length * 5;
        const userScore = currentAnswers.reduce((sum, ans) => sum + ans.value, 0);
        const score = Math.round((userScore / totalPossible) * 100);

        const scoreE = Math.round( (currentAnswers.filter(a => questionSet.find(q=>q.id === a.questionId)?.category === 'E').reduce((s,a)=>s+a.value, 0)) / (questionSet.filter(q=>q.category==='E').length*5) * 100);
        const scoreS = Math.round( (currentAnswers.filter(a => questionSet.find(q=>q.id === a.questionId)?.category === 'S').reduce((s,a)=>s+a.value, 0)) / (questionSet.filter(q=>q.category==='S').length*5) * 100);
        const scoreG = Math.round( (currentAnswers.filter(a => questionSet.find(q=>q.id === a.questionId)?.category === 'G').reduce((s,a)=>s+a.value, 0)) / (questionSet.filter(q=>q.category==='G').length*5) * 100);
        
        return { score_total: score, score_e: scoreE, score_s: scoreS, score_g: scoreG };
    };

    const handleSubmit = async () => {
        if (answers.length !== questions.length) {
            alert('Por favor, responda todas as perguntas.');
            return;
        }
        setIsLoading(true);
        
        const { recommendations, attention_points } = await generateEsgRecommendations(questions, answers);
        const scores = calculateScore(answers, questions);

        const newEvaluation = {
            id: String(Date.now()),
            supplier_name: supplierName,
            framework,
            is_free: reportType === 'free',
            date: new Date().toISOString(),
            answers,
            ...scores,
            recommendations,
            attention_points
        };

        saveEvaluation(newEvaluation);

        if (reportType === 'free') {
            updateUser({ has_free_report: true });
        } else if (user?.subscription === 'basic') {
            updateUser({ reports_left_this_month: (user.reports_left_this_month ?? 3) - 1 });
        }

        setIsLoading(false);
        navigate(`/dashboard/report/${newEvaluation.id}`);
    };
    
    const handlePayment = () => {
        // Simulate payment success
        alert("Pagamento de R$ 400,00 aprovado! Você pode gerar seu relatório completo.");
        setPaymentModalOpen(false);
        setReportType('paid');
        setStep(2);
    };

    if (step === 1) {
        return (
            <div>
                <h3 className="text-3xl font-medium text-gray-700">Gerar Novo Relatório</h3>
                <Card className="mt-8">
                    <h4 className="text-lg font-semibold">1. Escolha o tipo de relatório</h4>
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Button onClick={() => startReport('free')} disabled={!canGenerateFree} className="h-24 text-lg">
                            Gerar Relatório Gratuito {canGenerateFree ? '' : '(Já utilizado)'}
                        </Button>
                         <Button onClick={() => startReport('paid')} disabled={!canGeneratePaid && !mustBuy} className="h-24 text-lg">
                            Gerar Relatório Completo {mustBuy ? '(Comprar Avulso)' : ''}
                        </Button>
                    </div>
                    {mustBuy && <p className="text-center mt-4 text-sm text-gray-600">Você já usou seu relatório gratuito. Para gerar um relatório completo, compre avulso ou assine um plano.</p>}
                </Card>
                <Modal isOpen={isPaymentModalOpen} onClose={() => setPaymentModalOpen(false)} title="Comprar Relatório Completo">
                    <div>
                        <p className="text-gray-700 mb-4">Você está comprando um Relatório Completo por <strong>R$ 400,00</strong>.</p>
                        <p className="text-sm text-gray-500 mb-6">Esta é uma simulação de checkout. Em uma aplicação real, aqui estaria a integração com Stripe, Mercado Pago, etc.</p>
                        <Button onClick={handlePayment} className="w-full">Confirmar Pagamento</Button>
                    </div>
                </Modal>
            </div>
        );
    }

    if (step === 2) {
        return (
            <div>
                <h3 className="text-3xl font-medium text-gray-700">Avaliação de Fornecedor</h3>
                <p className="text-gray-600">Relatório: {reportType === 'free' ? 'Gratuito' : 'Completo'}</p>
                 <Card className="mt-8">
                     <div className="space-y-4">
                        <Input 
                            label="Nome do Fornecedor"
                            id="supplierName"
                            value={supplierName}
                            onChange={(e) => setSupplierName(e.target.value)}
                            required
                        />
                         {reportType === 'paid' && (
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Framework</label>
                                <select 
                                    value={framework} 
                                    onChange={(e) => setFramework(e.target.value as Framework)}
                                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md"
                                >
                                    <option>{Framework.GRI_SASB}</option>
                                    <option>{Framework.ISSB_CSRD}</option>
                                </select>
                            </div>
                         )}
                     </div>
                 </Card>

                 <Card className="mt-8">
                     <h4 className="text-xl font-semibold mb-4">Questionário</h4>
                     <div>
                         {questions.map(q => (
                             <Question 
                                key={q.id}
                                question={q}
                                value={answers.find(a => a.questionId === q.id)?.value || 0}
                                onChange={(value) => handleAnswerChange(q.id, value)}
                             />
                         ))}
                     </div>
                 </Card>
                 <div className="mt-8 flex justify-end">
                     <Button onClick={handleSubmit} isLoading={isLoading} size="lg" disabled={!supplierName}>
                         {isLoading ? 'Analisando...' : 'Gerar Relatório'}
                     </Button>
                 </div>
            </div>
        );
    }

    return null;
};

export default GenerateReportPage;
