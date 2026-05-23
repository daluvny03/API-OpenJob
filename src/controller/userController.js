import * as userService from '../service/userService.js';

export const register = async (req, res) => {
  try {
    const user = await userService.register(req.body);

    res.status(201).json({
      status: 'success',
      message: 'User registered successfully',
      data: user,
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { user, fromCache } = await userService.getUserById(req.params.id);
    res.setHeader('X-Data-Source', 'database')
    if (fromCache) {
      res.setHeader('X-Data-Source', 'cache');
    }
    res.status(200).json({
      status: 'success',
      message: 'User retrieved successfully',
      data: user,
    });
  } catch (err) {
    res.status(404).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const getProfile = async (req, res) => {
  try {
    const user = await userService.getProfile(req.user.id);

    res.status(200).json({
      status: 'success',
      message: 'Profile retrieved successfully',
      data: user,
    });
  } catch (err) {
    res.status(err.statusCode || 404).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const getProfileApplications = async (req, res) => {
  try {
    const applications = await userService.getProfileApplications(req.user.id);

    res.status(200).json({
      status: 'success',
      message: 'Profile applications retrieved successfully',
      data: {applications},
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const getProfileBookmarks = async (req, res) => {
  try {
    const bookmarks = await userService.getProfileBookmarks(req.user.id);

    res.status(200).json({
      status: 'success',
      message: 'Profile bookmarks retrieved successfully',
      data: bookmarks,
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};