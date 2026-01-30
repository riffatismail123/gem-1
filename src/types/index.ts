export interface Recipe {
  id: number;
  title: string;
  description: string;
  techTopic: string; // Changed from TechTopic to string
  imageColor: string;
  link: string;
  icon: string;
}

export interface TechTopicDetail {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
}

export interface NavItem {
  href: string;
  label: string;
  topic: string;
  description: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  techTopic: string;
  message: string;
}

export interface SupportTopic {
  id: string;
  label: string;
  icon: string;
  description: string;
}