import fs from 'fs';
import path from 'path';
import * as documentService from '../service/documentService.js';

export const getAllDocuments = async (req, res) => {
  try {
    const documents = await documentService.getAllDocuments();

    res.status(200).json({
      status: 'success',
      message: 'Documents retrieved successfully',
      data: { documents },
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
        status: 'failed',
        message: err.message,
        data: null
    })
  }
};

export const getDocumentById = async (req, res) => {
  try {
    const document = await documentService.getDocumentById(req.params.id);

    res.status(200).json({
      status: 'success',
      message: 'Document retrieved successfully',
      data: { document },
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const uploadDocument = async (req, res) => {
  try {
    const document = await documentService.uploadDocument(
      req.file,
      req.user.id
    );

    res.status(201).json({
      status: 'success',
      message: 'Document uploaded successfully',
      data: { document },
    });
  } catch (err) {
    if (req.file) {
      try {
        fs.unlinkSync(path.resolve(req.file.path));
      } catch (_) {}
    }
    res.status(400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};

export const deleteDocument = async (req, res) => {
  try {
    await documentService.deleteDocument(req.params.id, req.user.id);

    res.status(200).json({
      status: 'success',
      message: 'Document deleted successfully',
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};