import * as jobService from '../service/jobService.js';

export const getAllJobs = async (req, res) => {
  try {
    const jobs = await jobService.getAllJobs(req.query);

    res.status(200).json({
      status: 'success',
      message: 'Jobs retrieved successfully',
      data: { jobs },
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const getJobById = async (req, res) => {
  try {
    const job = await jobService.getJobById(req.params.id);

    res.status(200).json({
      status: 'success',
      message: 'Job retrieved successfully',
      data: job,
    });
  } catch (err) {
    res.status(err.statusCode || 404).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const getJobsByCompany = async (req, res) => {
  try {
    const jobs = await jobService.getJobsByCompany(req.params.companyId);

    res.status(200).json({
      status: 'success',
      message: 'Jobs by company retrieved successfully',
      data: {jobs} ,
    });
  } catch (err) {
    res.status(200).json({
      status: 'success',
      message: err.message,
      data: {jobs: []}
    });
  }
};

export const getJobsByCategory = async (req, res) => {
  try {
    const jobs = await jobService.getJobsByCategory(req.params.categoryId);

    res.status(200).json({
      status: 'success',
      message: 'Jobs by category retrieved successfully',
      data: {jobs},
    });
  } catch (err) {
    res.status(200).json({
      status: 'success',
      message: err.message,
      data: {jobs: []}
    });
  }
};

export const createJob = async (req, res) => {
  try {
    const job = await jobService.createJob(req.body);

    res.status(201).json({
      status: 'success',
      message: 'Job created successfully',
      data: job,
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const updateJob = async (req, res) => {
  try {
    const job = await jobService.updateJob(req.params.id, req.body);

    res.status(200).json({
      status: 'success',
      message: 'Job updated successfully',
      data: job,
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'error',
      message: err.message,
      data: null
    });
  }
};

export const deleteJob = async (req, res) => {
  try {
    await jobService.deleteJob(req.params.id);

    res.status(200).json({
      status: 'success',
      message: 'Job deleted successfully',
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};