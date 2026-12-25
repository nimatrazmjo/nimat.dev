export type ResourceTopic = {
  id: string;
  title: string;
};

export type Resource = {
  id: string;
  title: string;
  url: string;
  author: string;
  topic: string;
  type: string;
  level: string;
  cost: string;
  why: string;
  featured: boolean;
};

export type ResourceCollection = {
  lastReviewed: string;
  topics: ResourceTopic[];
  resources: Resource[];
};
