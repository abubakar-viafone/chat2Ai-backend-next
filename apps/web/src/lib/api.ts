export const authApi = {
  login: async (email: string, password: string) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
      credentials: 'include',
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Login failed');
    }

    const data = await response.json();
    return { user: data.user };
  },

  logout: async () => {
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    });
  },

  getMe: async () => {
    const response = await fetch('/api/auth/me', {
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Unauthorized');
    }

    return response.json();
  },
};

export const adminApi = {
  getOverview: async () => {
    const response = await fetch('/api/admin/overview', {
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to fetch overview');
    }

    return response.json();
  },
};

export const organizationsApi = {
  create: async (data: any) => {
    const response = await fetch('/api/organizations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to create organization');
    }

    return response.json();
  },
};
