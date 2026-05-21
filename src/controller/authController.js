import * as authService from '../service/authService.js';

export const login = async (req, res) => {
  try {
    const { accessToken, refreshToken, user } = await authService.login(req.body);

    res.status(200).json({
      status: 'success',
      message: 'Login successful',
      data: { accessToken, refreshToken, user },
    });
  } catch (err) {
    res.status(err.statusCode || 401).json({ 
      status: 'failed',
      message: err.message,
      data: null
     });
  }
};

export const refresh = async (req, res) => {
  try {
    const { accessToken } = await authService.refresh(req.body);

    res.status(200).json({
      status: 'success',
      message: 'Access token refreshed',
      data: { accessToken },
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({ 
      status: 'failed',
      message: err.message,
      data: null
     });
  }
};

export const logout = async (req, res) => {
  try {
    await authService.logout(req.body);

    res.status(200).json({
      status: 'success',
      message: 'Logout successful',
    });
  } catch (err) {
    res.status(400).json({ 
      status: 'failed',
      message: err.message,
      data: null
     });
  }
};