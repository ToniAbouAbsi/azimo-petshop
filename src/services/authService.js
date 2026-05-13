const API_URL =
  'https://script.google.com/macros/s/AKfycbwZkH2I6sNuvXIFaQZvur2E0Ev_HYQXLOJpW6AwXCy7Vpq2PRRlcyBy9u6j4W11MH2p/exec';

export const authenticateUser = async (
  phone,
  password,
  name = '',
  isLogin = true,
) => {
  try {
    const params = new URLSearchParams({
      action: isLogin ? 'login' : 'register',
      phone,
      password,
      name,
    });
    const res = await fetch(`${API_URL}?${params.toString()}`);
    return await res.json();
  } catch (err) {
    return { success: false, message: 'Database connection failed.' };
  }
};
