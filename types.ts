import React from 'react';

export type Language = 'EN' | 'TR' | 'RU';

export enum RiskLevel {
  HIGH = 'HIGH', // Deportation, Detention, V-87
  MEDIUM = 'MEDIUM', // Visa overstay < 3 months
  LOW = 'LOW', // General inquiry, citizenship application
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
  isUrgent?: boolean;
}

export interface TriageResult {
  riskLevel: RiskLevel;
  category: string;
  reply: string;
  requiresHuman: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}