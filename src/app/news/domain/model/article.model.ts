export interface NewsResponse {
  status: string;
  totalResults:number;
  articles:Article[];
}

export interface Interface {
  status:string;
  totalResults:number;
  articles:Article[];
}

export interface  Article {
  source:Source;
  author: string|null;
  tittle: string;
  description: string|null;
  url: string;
  urlToImage: string|null;
  publishedAt: Date;
  content:  string|null;
}

export interface Source {
  id: null|string;
  name:string;
}


