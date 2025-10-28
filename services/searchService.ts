import { API_BASE_URL } from '../config/baseUrl';
import { getToken } from './storage';

interface SearchResponse {
  success: boolean;
  message: string;
  data?: any;
}

export const performGlobalSearch = async (keyword: string): Promise<SearchResponse> => {
  try {
    const token = await getToken();
    const response = await fetch(`${API_BASE_URL}/global-search?keyword=${encodeURIComponent(keyword)}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (response.ok) {
      return {
        success: true,
        message: 'Search completed successfully',
        data: data,
      };
    } else {
      return {
        success: false,
        message: data.message || 'Search failed',
      };
    }
  } catch (error) {
    return {
      success: false,
      message: `Network error: ${error}`,
    };
  }
};

export const getAllTutors = async (): Promise<SearchResponse> => {
  try {
    const token = await getToken();
    const response = await fetch(`${API_BASE_URL}/tutor-details/all`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (response.ok) {
      return {
        success: true,
        message: 'Tutors fetched successfully',
        data: data || [],
      };
    } else {
      return {
        success: false,
        message: data.message || 'Failed to fetch tutors',
      };
    }
  } catch (error) {
    return {
      success: false,
      message: `Network error: ${error}`,
    };
  }
};

export const getAllSubjects = async (): Promise<SearchResponse> => {
  try {
    const token = await getToken();
    const response = await fetch(`${API_BASE_URL}/subjects/all`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (response.ok) {
      return {
        success: true,
        message: 'Subjects fetched successfully',
        data: data.result || [],
      };
    } else {
      return {
        success: false,
        message: data.message || 'Failed to fetch subjects',
      };
    }
  } catch (error) {
    return {
      success: false,
      message: `Network error: ${error}`,
    };
  }
};

export const getAllCourses = async (): Promise<SearchResponse> => {
  try {
    const token = await getToken();
    const response = await fetch(`${API_BASE_URL}/course`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (response.ok) {
      return {
        success: true,
        message: 'Courses fetched successfully',
        data: data.result || [],
      };
    } else {
      return {
        success: false,
        message: data.message || 'Failed to fetch courses',
      };
    }
  } catch (error) {
    return {
      success: false,
      message: `Network error: ${error}`,
    };
  }
};

export const getSubjectCounts = async (): Promise<SearchResponse> => {
  try {
    const token = await getToken();
    const response = await fetch(`${API_BASE_URL}/global-search/subject-total-count`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (response.ok) {
      return {
        success: true,
        message: 'Subject counts fetched successfully',
        data: data || [],
      };
    } else {
      return {
        success: false,
        message: data.message || 'Failed to fetch subject counts',
      };
    }
  } catch (error) {
    return {
      success: false,
      message: `Network error: ${error}`,
    };
  }
};

export const getTutorCountsByCountry = async (): Promise<SearchResponse> => {
  try {
    const token = await getToken();
    const response = await fetch(`${API_BASE_URL}/global-search/tutor-per-country`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (response.ok) {
      return {
        success: true,
        message: 'Country tutor counts fetched successfully',
        data: data || [],
      };
    } else {
      return {
        success: false,
        message: data.message || 'Failed to fetch country tutor counts',
      };
    }
  } catch (error) {
    return {
      success: false,
      message: `Network error: ${error}`,
    };
  }
};

export const getExpertiseCounts = async (): Promise<SearchResponse> => {
  try {
    const token = await getToken();
    const response = await fetch(`${API_BASE_URL}/global-search/expertise-count`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (response.ok) {
      return {
        success: true,
        message: 'Expertise counts fetched successfully',
        data: data || [],
      };
    } else {
      return {
        success: false,
        message: data.message || 'Failed to fetch expertise counts',
      };
    }
  } catch (error) {
    return {
      success: false,
      message: `Network error: ${error}`,
    };
  }
};

export const getRatingCounts = async (): Promise<SearchResponse> => {
  try {
    const token = await getToken();
    const response = await fetch(`${API_BASE_URL}/rating/global-count`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (response.ok) {
      return {
        success: true,
        message: 'Rating counts fetched successfully',
        data: data || {},
      };
    } else {
      return {
        success: false,
        message: data.message || 'Failed to fetch rating counts',
      };
    }
  } catch (error) {
    return {
      success: false,
      message: `Network error: ${error}`,
    };
  }
};

interface FilterParams {
  countries?: string[];
  subjects?: string[];
  expertiseLevels?: string[];
  ratings?: number[];
  minPrice?: number;
  maxPrice?: number;
}

export const performFilteredSearch = async (filters: FilterParams): Promise<SearchResponse> => {
  try {
    const token = await getToken();
    
    // Build query parameters
    const params = new URLSearchParams();
    params.append('keyword', 'tutor');
    
    if (filters.countries?.length) {
      filters.countries.forEach(country => params.append('countries', country));
    }
    if (filters.subjects?.length) {
      filters.subjects.forEach(subject => params.append('subjects', subject));
    }
    if (filters.expertiseLevels?.length) {
      filters.expertiseLevels.forEach(level => params.append('expertiseLevels', level));
    }
    if (filters.ratings?.length) {
      filters.ratings.forEach(rating => params.append('ratings', rating.toString()));
    }
    if (filters.minPrice !== undefined) {
      params.append('minPrice', filters.minPrice.toString());
    }
    if (filters.maxPrice !== undefined) {
      params.append('maxPrice', filters.maxPrice.toString());
    }
    
    console.log('🔍 Filter Search - URL:', `${API_BASE_URL}/global-search?${params.toString()}`);
    console.log('🔍 Filter Search - Filters:', filters);
    
    const response = await fetch(`${API_BASE_URL}/global-search?${params.toString()}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();
    console.log('🔍 Filter Search - Response:', data);

    if (response.ok) {
      return {
        success: true,
        message: 'Filtered search completed successfully',
        data: data,
      };
    } else {
      return {
        success: false,
        message: data.message || 'Filtered search failed',
      };
    }
  } catch (error) {
    console.error('🔍 Filter Search - Error:', error);
    return {
      success: false,
      message: `Network error: ${error}`,
    };
  }
};