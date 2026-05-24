import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Upload, AlertCircle, CheckCircle } from 'lucide-react';
import { Card, Button, Input } from '../components';
import { useTheme } from '../hooks';

const AddFIRPage = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    firNumber: '',
    title: '',
    location: '',
    date: '',
    time: '',
    reportedBy: '',
    officer: '',
    description: '',
    category: 'robbery',
    status: 'open',
    evidenceFile: null,
  });

  const categories = [
    'Robbery',
    'Theft',
    'Assault',
    'Fraud',
    'Cybercrime',
    'Drug Trafficking',
    'Violence',
    'Property Crime',
    'Other',
  ];

  const statuses = ['Open', 'Under Investigation', 'Closed', 'Pending'];

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firNumber.trim()) newErrors.firNumber = 'FIR number is required';
    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.reportedBy.trim()) newErrors.reportedBy = 'Reported by is required';
    if (!formData.officer.trim()) newErrors.officer = 'Officer is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (formData.description.length < 20) {
      newErrors.description = 'Description must be at least 20 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, evidenceFile: file }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setSuccess(true);
      setTimeout(() => {
        navigate('/firs');
      }, 1500);
    } catch (error) {
      setErrors({ submit: 'Failed to add FIR. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/firs')}
          className={`p-2 rounded-lg transition ${
            isDark
              ? 'hover:bg-dark-700 text-gray-400 hover:text-white'
              : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
          }`}
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-3xl font-bold">Add New FIR</h1>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Create a new First Information Report
          </p>
        </div>
      </div>

      {/* Success Alert */}
      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-500 bg-opacity-10 border border-green-500 text-green-500 px-4 py-3 rounded-lg flex items-center gap-3"
        >
          <CheckCircle className="w-5 h-5" />
          <span>FIR added successfully! Redirecting...</span>
        </motion.div>
      )}

      {/* Error Alert */}
      {errors.submit && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-danger-500 bg-opacity-10 border border-danger-500 text-danger-500 px-4 py-3 rounded-lg flex items-center gap-3"
        >
          <AlertCircle className="w-5 h-5" />
          <span>{errors.submit}</span>
        </motion.div>
      )}

      {/* Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h2 className="text-xl font-bold mb-6">FIR Details</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* FIR Number and Date Row */}
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="FIR Number"
                  name="firNumber"
                  placeholder="e.g., 2024-001"
                  value={formData.firNumber}
                  onChange={handleChange}
                  error={errors.firNumber}
                  required
                />
                <Input
                  label="Date"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleChange}
                  error={errors.date}
                  required
                />
              </div>

              {/* Title */}
              <Input
                label="Title"
                name="title"
                placeholder="Brief title of the incident"
                value={formData.title}
                onChange={handleChange}
                error={errors.title}
                required
              />

              {/* Location */}
              <Input
                label="Location"
                name="location"
                placeholder="Where did the incident occur?"
                value={formData.location}
                onChange={handleChange}
                error={errors.location}
                required
              />

              {/* Category and Status Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium">
                    Category <span className="text-danger-500">*</span>
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={`px-4 py-2 rounded-lg border transition ${
                      isDark
                        ? 'bg-dark-700 border-dark-600 text-white focus:border-primary-500'
                        : 'bg-white border-gray-300 text-gray-900 focus:border-primary-500'
                    } focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50`}
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat.toLowerCase()}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium">
                    Status <span className="text-danger-500">*</span>
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={`px-4 py-2 rounded-lg border transition ${
                      isDark
                        ? 'bg-dark-700 border-dark-600 text-white focus:border-primary-500'
                        : 'bg-white border-gray-300 text-gray-900 focus:border-primary-500'
                    } focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50`}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status.toLowerCase().replace(' ', '_')}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Reported By and Officer Row */}
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Reported By"
                  name="reportedBy"
                  placeholder="Name of reporter"
                  value={formData.reportedBy}
                  onChange={handleChange}
                  error={errors.reportedBy}
                  required
                />
                <Input
                  label="Assigned Officer"
                  name="officer"
                  placeholder="Officer name"
                  value={formData.officer}
                  onChange={handleChange}
                  error={errors.officer}
                  required
                />
              </div>

              {/* Description */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">
                  Description <span className="text-danger-500">*</span>
                  <span className="text-xs text-gray-500 ml-2">Minimum 20 characters</span>
                </label>
                <textarea
                  name="description"
                  placeholder="Detailed description of the incident..."
                  rows="5"
                  value={formData.description}
                  onChange={handleChange}
                  className={`px-4 py-2 rounded-lg border transition resize-none ${
                    isDark
                      ? 'bg-dark-700 border-dark-600 text-white placeholder-gray-500 focus:border-primary-500'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-primary-500'
                  } focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50`}
                />
                {errors.description && (
                  <span className="text-xs text-danger-500">{errors.description}</span>
                )}
              </div>

              {/* File Upload */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Evidence File (Optional)</label>
                <label
                  className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition ${
                    isDark
                      ? 'border-dark-600 hover:bg-dark-700 hover:border-primary-500'
                      : 'border-gray-300 hover:bg-gray-50 hover:border-primary-500'
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <Upload className="w-5 h-5 text-primary-500" />
                    <span className="text-sm">
                      {formData.evidenceFile
                        ? `Selected: ${formData.evidenceFile.name}`
                        : 'Click to upload or drag and drop'}
                    </span>
                    <span className="text-xs text-gray-400">
                      PDF, Images, or Documents up to 10MB
                    </span>
                  </div>
                  <input
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                  />
                </label>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate('/firs')}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={loading}
                  disabled={loading}
                >
                  {loading ? 'Adding FIR...' : 'Add FIR'}
                </Button>
              </div>
            </form>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card className="bg-gradient-to-br from-primary-500 to-primary-600 text-white">
            <h3 className="font-bold text-lg mb-4">Required Fields</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0">•</span>
                <span>FIR Number - Unique identifier</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0">•</span>
                <span>Title - Brief incident summary</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0">•</span>
                <span>Location - Where incident occurred</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0">•</span>
                <span>Date - When incident occurred</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0">•</span>
                <span>Description - Detailed information</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0">•</span>
                <span>Assigned Officer - Responsible officer</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </motion.div>
  );
};

export default AddFIRPage;
