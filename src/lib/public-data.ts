import { PORTFOLIO_CATEGORIES, PORTFOLIO_CONTENT } from '@/lib/portfolio-data';

export async function getPublicData() {
  return {
    content: PORTFOLIO_CONTENT,
    categories: PORTFOLIO_CATEGORIES,
  };
}
