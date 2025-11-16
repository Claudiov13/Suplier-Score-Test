
import React from 'react';
// Fix: Import Question from types.ts to use the centralized type definition.
import { Framework, Question } from './types';

export const FREE_QUESTIONS: Question[] = [
    { id: 'E1', category: 'E', text: 'A empresa possui uma política ambiental formal?' },
    { id: 'E2', category: 'E', text: 'A empresa mede e reporta suas emissões de gases de efeito estufa?' },
    { id: 'E3', category: 'E', text: 'Existem programas para redução do consumo de água e energia?' },
    { id: 'E4', category: 'E', text: 'A gestão de resíduos da empresa inclui reciclagem e descarte adequado?' },
    { id: 'S1', category: 'S', text: 'A empresa possui políticas de saúde e segurança no trabalho?' },
    { id: 'S2', category: 'S', text: 'Existem programas de diversidade e inclusão?' },
    { id: 'S3', category: 'S', text: 'A empresa proíbe o trabalho infantil e forçado em sua cadeia de suprimentos?' },
    { id: 'S4', category: 'S', text: 'A empresa oferece treinamento e desenvolvimento para seus funcionários?' },
    { id: 'G1', category: 'G', text: 'A empresa possui um código de conduta ética?' },
    { id: 'G2', category: 'G', text: 'Existe um canal de denúncias para práticas antiéticas?' },
    { id: 'G3', category: 'G', text: 'A estrutura de governança é clara e transparente?' },
    { id: 'G4', category: 'G', text: 'A empresa possui políticas anticorrupção e suborno?' },
];

export const FULL_QUESTIONS_A: Question[] = [
    ...FREE_QUESTIONS,
    // Environmental
    { id: 'E5', category: 'E', text: 'A empresa avalia os riscos climáticos para suas operações?' },
    { id: 'E6', category: 'E', text: 'São utilizados materiais sustentáveis ou reciclados nos produtos?' },
    { id: 'E7', category: 'E', text: 'A empresa possui certificações ambientais (ex: ISO 14001)?' },
    { id: 'E8', category: 'E', text: 'Há um plano de ação para proteger a biodiversidade nas áreas de operação?' },
    // Social
    { id: 'S5', category: 'S', text: 'A empresa respeita a liberdade de associação e negociação coletiva?' },
    { id: 'S6', category: 'S', text: 'Existem programas de engajamento com a comunidade local?' },
    { id: 'S7', category: 'S', text: 'A empresa garante a privacidade e segurança dos dados dos clientes?' },
    { id: 'S8', category: 'S', text: 'Os salários e benefícios são justos e competitivos?' },
    // Governance
    { id: 'G5', category: 'G', text: 'O conselho de administração possui membros independentes?' },
    { id: 'G6', category: 'G', text: 'A remuneração dos executivos está atrelada a metas ESG?' },
    { id: 'G7', category: 'G', text: 'A empresa realiza auditorias internas e externas regularmente?' },
    { id: 'G8', category: 'G', text: 'Existe transparência fiscal e pagamento de impostos em dia?' },
];

export const FULL_QUESTIONS_B: Question[] = [
    ...FREE_QUESTIONS,
    // Environmental
    { id: 'E5B', category: 'E', text: 'A empresa reporta de acordo com o TCFD (Task Force on Climate-related Financial Disclosures)?' },
    { id: 'E6B', category: 'E', text: 'A empresa tem metas de descarbonização baseadas na ciência (SBTi)?' },
    { id: 'E7B', category: 'E', text: 'Como a empresa gerencia a circularidade de seus produtos e embalagens?' },
    { id: 'E8B', category: 'E', text: 'A empresa mede e gerencia seu impacto na poluição do ar e da água?' },
    // Social
    { id: 'S5B', category: 'S', text: 'A empresa realiza due diligence de direitos humanos em sua cadeia de valor?' },
    { id: 'S6B', category: 'S', text: 'Como a empresa lida com os impactos de suas operações nas comunidades afetadas?' },
    { id: 'S7B', category: 'S', text: 'Existem políticas para garantir a segurança dos produtos e serviços?' },
    { id: 'S8B', category: 'S', text: 'A empresa tem um processo para ouvir e responder às partes interessadas (stakeholders)?' },
    // Governance
    { id: 'G5B', category: 'G', text: 'O processo de gestão de riscos integra os riscos ESG?' },
    { id: 'G6B', category: 'G', text: 'A empresa divulga publicamente seus gastos com lobby e contribuições políticas?' },
    { id: 'G7B', category: 'G', text: 'A diversidade do conselho de administração e da alta gestão é divulgada?' },
    { id: 'G8B', category: 'G', text: 'Como a empresa garante a resiliência de sua estratégia de negócios frente aos desafios ESG?' },
];

export const getQuestions = (framework: Framework, isFree: boolean): Question[] => {
    if (isFree) {
        return FREE_QUESTIONS;
    }
    return framework === Framework.GRI_SASB ? FULL_QUESTIONS_A : FULL_QUESTIONS_B;
};