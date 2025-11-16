
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../components/Button';

const LandingPage: React.FC = () => {
  return (
    <div className="bg-background text-secondary">
      {/* Header */}
      <header className="bg-surface shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">Supplier Score ESG</h1>
          <nav>
            <Link to="/login" className="text-secondary hover:text-primary mr-4">Login</Link>
            <Link to="/register"><Button size="sm">Criar conta grátis</Button></Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-primary text-white text-center py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-5xl font-extrabold mb-4">Avaliação ESG de Fornecedores em Minutos</h2>
          <p className="text-xl mb-8">Gere um relatório gratuito e visualize riscos ambientais, sociais e de governança imediatamente.</p>
          <Link to="/register"><Button size="lg" variant="outline">Criar conta grátis</Button></Link>
        </div>
      </section>

      {/* How it works Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-12">Como Funciona</h3>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-surface p-8 rounded-lg shadow-lg">
              <div className="bg-accent text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 text-2xl font-bold">1</div>
              <h4 className="text-xl font-semibold mb-2">Cadastre-se</h4>
              <p>Crie sua conta em segundos e tenha acesso imediato à plataforma.</p>
            </div>
            <div className="bg-surface p-8 rounded-lg shadow-lg">
              <div className="bg-accent text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 text-2xl font-bold">2</div>
              <h4 className="text-xl font-semibold mb-2">Gere 1 Relatório Gratuito</h4>
              <p>Responda um questionário rápido e obtenha um score ESG instantâneo para um fornecedor.</p>
            </div>
            <div className="bg-surface p-8 rounded-lg shadow-lg">
              <div className="bg-accent text-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 text-2xl font-bold">3</div>
              <h4 className="text-xl font-semibold mb-2">Faça Upgrade</h4>
              <p>Adquira relatórios completos ou assine um plano para monitorar múltiplos fornecedores.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-3xl font-bold mb-12">Planos e Preços</h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-surface p-8 rounded-lg shadow-lg border-2 border-accent">
              <h4 className="text-xl font-semibold mb-2">Relatório Gratuito</h4>
              <p className="text-4xl font-bold mb-4">Grátis</p>
              <ul className="text-left space-y-2 mb-6">
                <li>✓ 1 avaliação de fornecedor</li>
                <li>✓ Questionário simplificado</li>
                <li>✓ Score ESG básico</li>
                <li>✓ 3 recomendações gerais</li>
              </ul>
              <Link to="/register"><Button className="w-full">Comece agora</Button></Link>
            </div>
            <div className="bg-surface p-8 rounded-lg shadow-lg">
              <h4 className="text-xl font-semibold mb-2">Relatório Completo</h4>
              <p className="text-4xl font-bold mb-4">R$ 400</p>
              <p className="mb-4">por fornecedor</p>
              <ul className="text-left space-y-2 mb-6">
                <li>✓ Avaliação detalhada</li>
                <li>✓ Questionário completo</li>
                <li>✓ Subscores E, S e G</li>
                <li>✓ PDF exportável</li>
              </ul>
               <Link to="/register"><Button variant="secondary" className="w-full">Comprar avulso</Button></Link>
            </div>
            <div className="bg-surface p-8 rounded-lg shadow-lg">
              <h4 className="text-xl font-semibold mb-2">Assinatura Básica</h4>
              <p className="text-4xl font-bold mb-4">R$ 200<span className="text-lg font-normal">/mês</span></p>
              <ul className="text-left space-y-2 mb-6">
                <li>✓ <strong>3 relatórios completos</strong>/mês</li>
                <li>✓ Histórico de avaliações</li>
                <li>✓ Acesso a ambos frameworks</li>
                <li>✓ Suporte prioritário</li>
              </ul>
              <Link to="/register"><Button variant="secondary" className="w-full">Assinar plano</Button></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-8">
        <div className="container mx-auto px-6 text-center">
          <p>&copy; {new Date().getFullYear()} Supplier Score ESG. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
