export interface CatFact {
  text: string;
  id: string;
  type: string;
  upvotes: number;
}

export interface ApiResponse {
  success: boolean;
  data: CatFact;
  fallback?: boolean;
  message?: string;
}

export async function fetchCatFact(): Promise<CatFact> {
  try {
    // Verwende den internen API-Endpunkt anstatt der externen API
    const response = await fetch('/api/facts', {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      // Keine Cache-Kontrolle für frische Daten bei jedem Request
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const apiResponse: ApiResponse = await response.json();
    
    if (!apiResponse.success || !apiResponse.data || !apiResponse.data.text) {
      throw new Error('Invalid cat fact data received from API');
    }

    // Log wenn Fallback verwendet wird
    if (apiResponse.fallback) {
      console.warn('Using fallback cat fact:', apiResponse.message);
    }

    return apiResponse.data;
  } catch (error) {
    console.error('Error fetching cat fact:', error);
    throw new Error('Failed to fetch cat fact. Please try again.');
  }
}