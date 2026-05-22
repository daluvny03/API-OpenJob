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
    const fullPath = documentService.resolveDocumentPath(document.filepath);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline');
    res.sendFile(fullPath, (err) => {
      if (err) next(err);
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
      data: {
        'documentId' : document.documentid,
        'filename' : document.filepath,
        'originalName' : document.filename,
        'size' : parseInt(document.size),
      },
    });
  } catch (err) {
    if (req.document) {
      try {
        fs.unlinkSync(path.resolve(req.document.path));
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

export const downloadDocument = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id; 

    const document = await documentService.getDocumentById(id);

    if (document.user_id !== userId) {
      return res.status(403).json({
        status: 'fail',
        message: 'You are not authorized to access this document',
      });
    }

    const fullPath = documentService.resolveDocumentPath(document.file_path);

    const fileName = path.basename(fullPath);
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${fileName}"`
    );

    res.download(fullPath, fileName, (err) => {
      if (err) {
        next(err); 
      }
    });
  } catch (err) {
    res.status(err.statusCode || 400).json({
      status: 'failed',
      message: err.message,
      data: null
    });
  }
};