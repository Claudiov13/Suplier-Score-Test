
import React from 'react';
import Card from '../../components/Card';
import Button from '../../components/Button';

// Mock data, in a real app this would come from an API
const mockUsers = [
    { id: 1, name: 'Empresa Exemplo', email: 'user@example.com', plan: 'Gratuito', free_report_used: false },
    { id: 3, name: 'Cliente Premium', email: 'premium@example.com', plan: 'Assinatura Básica', free_report_used: true },
    { id: 4, name: 'Novo Lead', email: 'lead@example.com', plan: 'Gratuito', free_report_used: true },
];

const AdminUsers: React.FC = () => {
    
    const handleExportLeads = () => {
        const leads = mockUsers.filter(u => u.free_report_used && u.plan === 'Gratuito');
        const csvContent = "data:text/csv;charset=utf-8," 
            + "id,name,email\n" 
            + leads.map(u => `${u.id},"${u.name}","${u.email}"`).join("\n");
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "leads_esg.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <Card>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Gerenciamento de Usuários</h2>
                <Button onClick={handleExportLeads} size="sm">Exportar Leads (CSV)</Button>
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plano</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lead (Usou Gratuito)</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {mockUsers.map(user => (
                            <tr key={user.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.plan}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.free_report_used ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                        {user.free_report_used ? 'Sim' : 'Não'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default AdminUsers;
