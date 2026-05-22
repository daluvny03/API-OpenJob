import * as companyService from '../service/companiesService.js';

export const getAllCompanies = async (req, res) => {
  try {
    const companies = await companyService.getAllCompanies();

    res.status(200).json({
      status: 'success',
      message: 'Companies retrieved successfully',
      data: {companies},
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'error',
      message: err.message,
      data: null
    });
  }
};

export const getCompanyById = async (req, res) => {
  try {
    console.log('padahal ini kenapa bisa user not defined anjeng')
    console.log('apa karena ini : ', req.params.id)
    const { company, fromCache } = await companyService.getCompanyById(req.params.id);
    res.setHeader('X-Data-Source', 'database')
    if(fromCache){
      res.setHeader('X-Data-Source', 'cache')
    }
    res.status(200).json({
      status: 'success',
      message: 'Company retrieved successfully',
      data: company,
    });
  } catch (err) {
    res.status(err.statusCode || 404).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const createCompany = async (req, res) => {
  try {
    const company = await companyService.createCompany(req.body, req.user.id);

    res.status(201).json({
      status: 'success',
      message: 'Company created successfully',
      data: company,
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const updateCompany = async (req, res) => {
  try {
    const company = await companyService.updateCompany(
      req.params.id,
      req.body,
      req.user.id
    );

    res.status(200).json({
      status: 'success',
      message: 'Company updated successfully',
      data: company,
    });
  } catch (err) {
    res.status(err.statusCode || 404).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const deleteCompany = async (req, res) => {
  try {
    await companyService.deleteCompany(req.params.id, req.user.id);

    res.status(200).json({
      status: 'success',
      message: 'Company deleted successfully',
    });
  } catch (err) {
    res.status(404).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};