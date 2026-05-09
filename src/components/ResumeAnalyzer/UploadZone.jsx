import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { Upload, FileText } from 'lucide-react';

const UploadZone = ({ onFileSelect, selectedFile }) => {
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      onFileSelect(acceptedFiles[0]);
    }
  }, [onFileSelect]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    maxFiles: 1
  });

  return (
    <motion.div
      {...getRootProps()}
      className={`glass rounded-2xl p-12 border-2 border-dashed cursor-pointer transition-all ${
        isDragActive ? 'border-blue-500 bg-blue-50' : 'border-blue-200'
      }`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-4">
        {selectedFile ? (
          <>
            <FileText className="w-16 h-16 text-blue-600" />
            <div className="text-center">
              <p className="text-xl font-semibold text-slate-900">{selectedFile.name}</p>
              <p className="text-sm text-slate-500">{(selectedFile.size / 1024).toFixed(2)} KB</p>
            </div>
          </>
        ) : (
          <>
            <Upload className="w-16 h-16 text-blue-500" />
            <div className="text-center">
              <p className="text-xl font-semibold mb-2 text-slate-900">
                {isDragActive ? 'Drop your resume here' : 'Drag & drop your resume'}
              </p>
              <p className="text-sm text-slate-500">or click to browse (PDF only)</p>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default UploadZone;
