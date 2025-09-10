import React, { useState } from 'react';
import { Tab, Jurisdiction, Document, ChatMessage } from './types';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import LegalAnalysisTab from './components/tabs/LegalAnalysisTab';
import DocumentAnalysisTab from './components/tabs/DocumentAnalysisTab';
import CaseResearchTab from './components/tabs/CaseResearchTab';
import AnalyticsDashboardTab from './components/tabs/AnalyticsDashboardTab';
import LegalToolsTab from './components/tabs/LegalToolsTab';
import SystemManagementTab from './components/tabs/SystemManagementTab';

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>(Tab.LegalAnalysis);
    const [jurisdiction, setJurisdiction] = useState<Jurisdiction>(Jurisdiction.India);
    const [documents, setDocuments] = useState<Document[]>([]);
    const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
        {
            sender: 'ai',
            text: `Welcome to AN-Voc8. How can I assist you with your legal analysis in ${jurisdiction} today? You can upload documents in the 'Document Analysis' tab to use them as context.\n\nDisclaimer: The answers provided by AN-Voc8 may not always be 100% accurate and are intended for advisory and suggestion purposes only. Please consult with a qualified legal professional for critical matters.`
        }
    ]);

    const addDocument = (doc: Document) => {
        setDocuments(prev => [...prev, doc]);
    };

    const renderContent = () => {
        switch (activeTab) {
            case Tab.LegalAnalysis:
                return <LegalAnalysisTab documents={documents} jurisdiction={jurisdiction} messages={chatMessages} setMessages={setChatMessages} />;
            case Tab.DocumentAnalysis:
                // FIX: Pass the current jurisdiction to the DocumentAnalysisTab.
                return <DocumentAnalysisTab addDocument={addDocument} jurisdiction={jurisdiction} />;
            case Tab.CaseResearch:
                return <CaseResearchTab jurisdiction={jurisdiction} />;
            case Tab.AnalyticsDashboard:
                return <AnalyticsDashboardTab />;
            case Tab.LegalTools:
                return <LegalToolsTab jurisdiction={jurisdiction} />;
            case Tab.SystemManagement:
                return <SystemManagementTab />;
            default:
                return <LegalAnalysisTab documents={documents} jurisdiction={jurisdiction} messages={chatMessages} setMessages={setChatMessages} />;
        }
    };

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header jurisdiction={jurisdiction} setJurisdiction={setJurisdiction} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900 p-4 sm:p-6 md:p-8">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
};

export default App;