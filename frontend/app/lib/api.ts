import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface AnalyzeRequest {
  name: string;
  location: string;
  maxReviews: number;
}

export interface AnalyzeResponse {
  success: boolean;
  data: {
    business: {
      name: string;
      location: string;
      lastFetchedAt: string;
    };
    reviews: Array<{
      id: string;
      source: string;
      author: string;
      rating: number;
      text: string;
      url: string;
      date: string;
      sentiment: string;
      emotion: string;
      key_topics: string[];
      priority: string;
      suggested_response: string;
    }>;
    analysis: {
      sentiment: string;
      sentiment_score: number;
      key_themes: string[];
      positives: string[];
      negatives: string[];
      summary: string;
      positive_summary: string;
      negative_summary: string;
      neutral_summary: string;
      top_complaints: string[];
      top_compliments: string[];
      recommendations: string[];
    };
    reputation: {
      score: number;
      status: string;
      summary: string;
    };
    dashboard_metrics: {
      total_reviews: number;
      average_rating: number;
      reviews_fetched: number;
      reviews_analyzed_by_ai: number;
      source_breakdown: Record<string, number>;
      cache_hit: boolean;
    };
    connector_errors: string[];
  };
}

export async function analyzeBusiness(request: AnalyzeRequest) {
  const response = await api.post<AnalyzeResponse>('/api/analyze', request);
  return response.data;
}
