
import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Modal from '../../components/Modal';

const BillingPage: React.FC = () => {
    const { user, updateUser } = useAuth();
    const [isModalOpen, setModalOpen] = useState(false);

    const handleSubscribe = () => {
        // Simulate successful subscription
        updateUser({ 
            subscription: 'basic',
            reports_left_this_month: 3 
        });
        alert('Assinatura ativada com sucesso!');
        setModalOpen(false);
    };
    
    const handleCancel = () => {
        if(window.confirm('Tem certeza que deseja cancelar sua assinatura? Você perderá o acesso aos relatórios no final do ciclo de faturamento.')) {
            updateUser({ subscription: 'none' });
            alert('Assinatura cancelada.');
        }
    };

    return (
        <div>
            <h3 className="text-3xl font-medium text-gray-700">Assinatura e Faturamento</h3>

            <Card className="mt-8">
                <h4 className="text-xl font-semibold">Seu Plano Atual</h4>
                {user?.subscription === 'basic' ? (
                    <div className="mt-4">
                        <p className="text-2xl font-bold text-primary">Assinatura Básica</p>
                        <p className="text-gray-600">R$ 200,00 por mês.</p>
                        <p className="text-gray-600 mt-2">Você pode gerar até <strong>{user.reports_left_this_month ?? 3} relatórios completos</strong> este mês.</p>
                        <p className="text-gray-500 text-sm mt-1">Próxima renovação em: {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
                        <Button variant="outline" className="mt-6 border-red-500 text-red-500 hover:bg-red-500" onClick={handleCancel}>
                            Cancelar Assinatura
                        </Button>
                    </div>
                ) : (
                    <div className="mt-4">
                        <p className="text-2xl font-bold text-primary">Plano Gratuito</p>
                        <p className="text-gray-600 mt-2">Faça upgrade para a Assinatura Básica e avalie até 3 fornecedores por mês.</p>
                        <Button className="mt-6" onClick={() => setModalOpen(true)}>
                            Fazer Upgrade por R$ 200/mês
                        </Button>
                    </div>
                )}
            </Card>

            <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="Confirmar Assinatura">
                 <div>
                    <p className="text-gray-700 mb-4">Você está assinando o plano <strong>Assinatura Básica</strong> por <strong>R$ 200,00/mês</strong>.</p>
                    <p className="text-sm text-gray-500 mb-6">Esta é uma simulação de checkout. A cobrança será recorrente.</p>
                    <Button onClick={handleSubscribe} className="w-full">Confirmar Assinatura</Button>
                </div>
            </Modal>
        </div>
    );
};

export default BillingPage;
