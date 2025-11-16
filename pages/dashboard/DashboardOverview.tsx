
import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import Card from '../../components/Card';
import { Link } from 'react-router-dom';
import Button from '../../components/Button';

const DashboardOverview: React.FC = () => {
    const { user } = useAuth();

    return (
        <div>
            <h3 className="text-3xl font-medium text-gray-700">Visão Geral</h3>
            <p className="mt-1 text-gray-500">Bem-vindo(a) de volta, {user?.name}!</p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                    <h4 className="text-lg font-semibold text-gray-700">Status da Conta</h4>
                    <p className="mt-2 text-gray-600">
                        Plano: <span className="font-bold text-primary">{user?.subscription === 'basic' ? 'Assinatura Básica' : 'Gratuito'}</span>
                    </p>
                    {user?.subscription === 'basic' && (
                         <p className="mt-1 text-gray-600">
                            Relatórios restantes este mês: <span className="font-bold text-primary">{user.reports_left_this_month ?? 3}</span>
                        </p>
                    )}
                </Card>

                {!user?.has_free_report && user?.subscription === 'none' && (
                    <Card className="bg-primary text-white">
                        <h4 className="text-lg font-semibold">Seu Relatório Gratuito</h4>
                        <p className="mt-2">Você ainda não gerou seu relatório gratuito. Comece agora a avaliar seu primeiro fornecedor.</p>
                        <Link to="/dashboard/generate-report" className="mt-4 inline-block">
                             <Button variant="outline" className="bg-white hover:bg-gray-100">Gerar Relatório Gratuito</Button>
                        </Link>
                    </Card>
                )}

                 <Card>
                    <h4 className="text-lg font-semibold text-gray-700">Ações Rápidas</h4>
                     <div className="mt-4 flex flex-col space-y-2">
                        <Link to="/dashboard/generate-report">
                           <Button className="w-full justify-start">Nova Avaliação</Button>
                        </Link>
                         <Link to="/dashboard/history">
                           <Button variant="secondary" className="w-full justify-start">Ver Histórico</Button>
                        </Link>
                    </div>
                </Card>
            </div>
            
        </div>
    );
};

export default DashboardOverview;
