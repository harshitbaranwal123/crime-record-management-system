import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Upload, AlertCircle, CheckCircle, Camera } from 'lucide-react';
import { Card, Button, Input } from '../components';
import { useTheme } from '../hooks';

const AddCriminalPage = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [previewImage, setPreviewImage] = useState(null);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    criminalId: '',
    dateOfBirth: '',
    gender: 'male',
    nationality: '',
    status: 'wanted',
    category: 'robbery',
    height: '',
    weight: '',
    distinguishingMarks: '',
    knownAliases: '',
    crimes: '',
    photo: null,
    address: '',
    contactNumber: '',
  });

  const categories = [
    'Robbery',
    'Theft',
    'Assault',
    'Fraud',
    'Cybercrime',
    'Drug Trafficking',
    'Murder',
    'Gang Activities',
    'Other',
  ];

  const statuses = ['Wanted', 'Arrested', 'Released', 'Deceased'];

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.criminalId.trim()) newErrors.criminalId = 'Criminal ID is required';
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData.nationality.trim()) newErrors.nationality = 'Nationality is required';
    if (!formData.crimes.trim()) newErrors.crimes = 'At least one crime must be listed';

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

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, photo: file }));
      const reader = new FileReader();
      reader.onload = (event) => {
        setPreviewImage(event.target?.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSuccess(true);
      setTimeout(() => {
        navigate('/criminals');
      }, 1500);
    } catch (error) {
      setErrors({ submit: 'Failed to add criminal record. Please try again.' });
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
          onClick={() => navigate('/criminals')}
          className={`p-2 rounded-lg transition ${
            isDark
              ? 'hover:bg-dark-700 text-gray-400 hover:text-white'
              : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
          }`}
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-3xl font-bold">Add Criminal Record</h1>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Create a new criminal record in the database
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
          <span>Criminal record added successfully! Redirecting...</span>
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
            <h2 className="text-xl font-bold mb-6">Personal Information</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Row */}
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  name="firstName"
                  placeholder="First name"
                  value={formData.firstName}
                  onChange={handleChange}
                  error={errors.firstName}
                  required
                />
                <Input
                  label="Last Name"
                  name="lastName"
                  placeholder="Last name"
                  value={formData.lastName}
                  onChange={handleChange}
                  error={errors.lastName}
                  required
                />
              </div>

              {/* ID and DOB Row */}
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Criminal ID"
                  name="criminalId"
                  placeholder="e.g., CS001"
                  value={formData.criminalId}
                  onChange={handleChange}
                  error={errors.criminalId}
                  required
                />
                <Input
                  label="Date of Birth"
                  name="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  error={errors.dateOfBirth}
                  required
                />
              </div>

              {/* Gender and Nationality Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium">Gender</label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className={`px-4 py-2 rounded-lg border transition ${
                      isDark
                        ? 'bg-dark-700 border-dark-600 text-white focus:border-primary-500'
                        : 'bg-white border-gray-300 text-gray-900 focus:border-primary-500'
                    } focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50`}
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <Input
                  label="Nationality"
                  name="nationality"
                  placeholder="e.g., Indian"
                  value={formData.nationality}
                  onChange={handleChange}
                  error={errors.nationality}
                  required
                />
              </div>

              {/* Height and Weight Row */}
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Height (cm)"
                  name="height"
                  type="number"
                  placeholder="e.g., 180"
                  value={formData.height}
                  onChange={handleChange}
                />
                <Input
                  label="Weight (kg)"
                  name="weight"
                  type="number"
                  placeholder="e.g., 75"
                  value={formData.weight}
                  onChange={handleChange}
                />
              </div>

              {/* Status and Category Row */}
              <div className="grid grid-cols-2 gap-4">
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
                      <option key={status} value={status.toLowerCase()}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium">
                    Primary Crime <span className="text-danger-500">*</span>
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
              </div>

              {/* Distinguishing Marks */}
              <Input
                label="Distinguishing Marks"
                name="distinguishingMarks"
                placeholder="Scars, tattoos, birthmarks, etc."
                value={formData.distinguishingMarks}
                onChange={handleChange}
              />

              {/* Known Aliases */}
              <Input
                label="Known Aliases"
                name="knownAliases"
                placeholder="Comma separated list of aliases"
                value={formData.knownAliases}
                onChange={handleChange}
              />

              {/* Crimes */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">
                  Known Crimes <span className="text-danger-500">*</span>
                </label>
                <textarea
                  name="crimes"
                  placeholder="List all known crimes and incidents..."
                  rows="3"
                  value={formData.crimes}
                  onChange={handleChange}
                  className={`px-4 py-2 rounded-lg border transition resize-none ${
                    isDark
                      ? 'bg-dark-700 border-dark-600 text-white placeholder-gray-500 focus:border-primary-500'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-primary-500'
                  } focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50`}
                />
                {errors.crimes && (
                  <span className="text-xs text-danger-500">{errors.crimes}</span>
                )}
              </div>

              {/* Address */}
              <Input
                label="Last Known Address"
                name="address"
                placeholder="Complete address"
                value={formData.address}
                onChange={handleChange}
              />

              {/* Contact Number */}
              <Input
                label="Contact Number"
                name="contactNumber"
                placeholder="Phone number if available"
                value={formData.contactNumber}
                onChange={handleChange}
              />

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate('/criminals')}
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
                  {loading ? 'Adding Record...' : 'Add Criminal Record'}
                </Button>
              </div>
            </form>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Photo Upload */}
          <Card>
            <h3 className="font-bold text-lg mb-4">Photo</h3>
            <label className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition block`}>
              {previewImage ? (
                <div className="flex flex-col items-center gap-3">
                  <img
                    src={previewImage}
                    alt="Preview"
                    className="w-32 h-32 rounded-lg object-cover"
                  />
                  <button
                    type="button"
                    className="text-sm text-primary-500 hover:underline"
                    onClick={(e) => {
                      e.preventDefault();
                      setPreviewImage(null);
                      setFormData((prev) => ({ ...prev, photo: null }));
                    }}
                  >
                    Change Photo
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Camera className="w-8 h-8 text-primary-500" />
                  <span className="text-sm">Upload Photo</span>
                  <span className="text-xs text-gray-400">JPG or PNG, Max 5MB</span>
                </div>
              )}
              <input
                type="file"
                onChange={handlePhotoChange}
                className="hidden"
                accept=".jpg,.jpeg,.png"
              />
            </label>
          </Card>

          {/* Required Fields */}
          <Card className="bg-gradient-to-br from-primary-500 to-primary-600 text-white">
            <h3 className="font-bold text-lg mb-4">Required Fields</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0">•</span>
                <span>First & Last Name</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0">•</span>
                <span>Criminal ID</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0">•</span>
                <span>Date of Birth</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0">•</span>
                <span>Nationality</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lg mt-0">•</span>
                <span>Known Crimes</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </motion.div>
  );
};

export default AddCriminalPage;
