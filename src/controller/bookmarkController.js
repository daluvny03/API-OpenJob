import * as bookmarkService from '../service/bookmarkService.js';

export const createBookmark = async (req, res) => {
  try {
    const bookmark = await bookmarkService.createBookmark(
      req.params.jobId,
      req.user.id
    );

    res.status(201).json({
      status: 'success',
      message: 'Job bookmarked successfully',
      data: bookmark,
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const getBookmarkById = async (req, res) => {
  try {
    const bookmark = await bookmarkService.getBookmarkById(
      req.params.jobId,
      req.params.id,
      req.user.id
    );

    res.status(200).json({
      status: 'success',
      message: 'Bookmark retrieved successfully',
      data: bookmark,
    });
  } catch (err) {
    res.status(err.statusCode || 404).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const deleteBookmark = async (req, res) => {
  try {
    await bookmarkService.deleteBookmark(
      req.params.jobId,
      req.user.id
    );

    res.status(200).json({
      status: 'success',
      message: 'Bookmark removed successfully',
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const getAllBookmarks = async (req, res) => {
  try {
    const { bookmarks, fromCache } = await bookmarkService.getAllBookmarks(req.user.id);
      res.setHeader('X-Data-Source', 'database')
      if(fromCache){
        res.setHeader('X-Data-Source', 'cache')
      }
    res.status(200).json({
      status: 'success',
      message: 'Bookmarks retrieved successfully',
      data: { bookmarks },
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};