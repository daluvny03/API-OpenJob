import { application } from 'express';
import * as applicationService from '../service/applicationService.js';

export const createApplication = async (req, res) => {
  try {
    const application = await applicationService.createApplication(
      req.body,
      req.user.id
    );

    res.status(201).json({
      status: 'success',
      message: 'Application submitted successfully',
      data: application,
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const getAllApplications = async (req, res) => {
  try {
    const applications = await applicationService.getAllApplications();

    res.status(200).json({
      status: 'success',
      message: 'Applications retrieved successfully',
      data: { applications },
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const getApplicationById = async (req, res) => {
  try {
    const { applications, fromCache } = await applicationService.getApplicationById(req.params.id);
      res.setHeader('X-Data-Source', 'database')
      if(fromCache){
        res.setHeader('X-Data-Source', 'cache')
      }
    res.status(200).json({
      status: 'success',
      message: 'Application retrieved successfully',
      data: applications,
    });
  } catch (err) {
    res.status(404).json({
      status: 'success',
      message: err.message,
      data: {applications: []}
    });
  }
};

export const getApplicationsByUser = async (req, res) => {
  try {
    const { applications, fromCache } = await applicationService.getApplicationsByUser(req.params.userId);
  
    res.setHeader('X-Data-Source', fromCache ? 'cache' : 'database');
    const cleanApplications = Array.isArray(applications) 
      ? applications 
      : (applications && Array.isArray(applications.applications) ? applications.applications : []);

    res.status(200).json({
      status: 'success',
      message: 'Applications by user retrieved successfully',
      data: { 
        applications: cleanApplications 
      },
    });
  } catch (err) {
    const statusCode = err.statusCode || 200; 
    
    res.status(statusCode).json({
      status: 'success', 
      message: err.message,
      data: { 
        applications: []
      }
    });
  }
};

export const getApplicationsByJob = async (req, res) => {
  try {
    const { applications, fromCache } = await applicationService.getApplicationsByJob(req.params.jobId);
      res.setHeader('X-Data-Source', 'database')
      if(fromCache){
        res.setHeader('X-Data-Source', 'cache')
      }
    res.status(200).json({
      status: 'success',
      message: 'Applications by job retrieved successfully',
      data: { applications },
    });
  } catch (err) {
    res.status(err.statusCode || 404).json({
      status: 'success',
      message: err.message,
      data: {applications: []}
    });
  }
};

export const updateApplication = async (req, res) => {
  try {
    const application = await applicationService.updateApplication(
      req.params.id,
      req.body,
      req.user.id
    );

    res.status(200).json({
      status: 'success',
      message: 'Application updated successfully',
      data: application,
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const deleteApplication = async (req, res) => {
  try {
    await applicationService.deleteApplication(req.params.id, req.user.id);

    res.status(200).json({
      status: 'success',
      message: 'Application deleted successfully',
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};