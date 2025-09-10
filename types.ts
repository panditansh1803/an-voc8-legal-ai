
export enum Tab {
    LegalAnalysis = 'Legal Analysis',
    DocumentAnalysis = 'Document Analysis',
    CaseResearch = 'Case Research',
    AnalyticsDashboard = 'Analytics Dashboard',
    LegalTools = 'Legal Tools',
    SystemManagement = 'System Management',
}

export enum Jurisdiction {
    India = 'India',
    USA = 'USA',
    UK = 'UK',
    Canada = 'Canada',
    Australia = 'Australia',
    Singapore = 'Singapore',
}

export interface Document {
    id: string;
    name: string;
    content: string;
    type: string;
}

export interface ChatMessage {
    sender: 'user' | 'ai';
    text: string;
    sources?: { title: string; uri: string }[];
}

export enum LegalTool {
    CostEstimator = 'Cost Estimator',
    TimelineEstimator = 'Timeline Estimator',
    DocumentGenerator = 'Document Generator',
    SuccessProbability = 'Success Probability',
}
