import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const LoginForm = ({ currentLanguage, onVoiceInput }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Mock credentials for different user types
  const mockCredentials = {
    farmer: { username: '9876543210', password: 'farmer123' },
    expert: { username: 'expert@agri.gov.in', password: 'expert456' },
    admin: { username: 'admin', password: 'admin789' }
  };

  const getLocalizedText = (key) => {
    const texts = {
      hi: {
        username: 'मोबाइल नंबर या उपयोगकर्ता नाम',
        usernamePlaceholder: 'अपना मोबाइल नंबर दर्ज करें',
        password: 'पासवर्ड',
        passwordPlaceholder: 'अपना पासवर्ड दर्ज करें',
        login: 'लॉगिन करें',
        forgotPassword: 'पासवर्ड भूल गए?',
        register: 'नया खाता बनाएं',
        voiceInput: 'आवाज़ से बोलें',
        invalidCredentials: 'गलत उपयोगकर्ता नाम या पासवर्ड',
        fillAllFields: 'कृपया सभी फ़ील्ड भरें'
      },
      en: {
        username: 'Mobile Number or Username',
        usernamePlaceholder: 'Enter your mobile number',
        password: 'Password',
        passwordPlaceholder: 'Enter your password',
        login: 'Login',
        forgotPassword: 'Forgot Password?',
        register: 'Create New Account',
        voiceInput: 'Speak to enter',
        invalidCredentials: 'Invalid username or password',
        fillAllFields: 'Please fill all fields'
      }
    };
    return texts?.[currentLanguage]?.[key] || texts?.en?.[key];
  };

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.username?.trim()) {
      newErrors.username = getLocalizedText('fillAllFields');
    }
    
    if (!formData?.password?.trim()) {
      newErrors.password = getLocalizedText('fillAllFields');
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleLogin = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      // Check against mock credentials
      const isValidCredentials = Object.values(mockCredentials)?.some(
        cred => cred?.username === formData?.username && cred?.password === formData?.password
      );

      if (isValidCredentials) {
        // Store user session
        localStorage.setItem('userSession', JSON.stringify({
          username: formData?.username,
          loginTime: new Date()?.toISOString(),
          userType: formData?.username?.includes('@') ? 'expert' : 
                   formData?.username === 'admin' ? 'admin' : 'farmer'
        }));
        
        navigate('/dashboard');
      } else {
        setErrors({
          general: getLocalizedText('invalidCredentials')
        });
      }
      
      setIsLoading(false);
    }, 1500);
  };

  const handleVoiceInput = (field) => {
    if (onVoiceInput) {
      onVoiceInput(field, (value) => {
        setFormData(prev => ({
          ...prev,
          [field]: value
        }));
      });
    }
  };

  const handleForgotPassword = () => {
    alert(currentLanguage === 'hi' ?'पासवर्ड रीसेट सुविधा जल्द आ रही है!' :'Password reset feature coming soon!'
    );
  };

  const handleRegister = () => {
    alert(currentLanguage === 'hi' ?'नया खाता बनाने की सुविधा जल्द आ रही है!' :'Registration feature coming soon!'
    );
  };

  return (
    <div className="w-full max-w-md">
      <form onSubmit={handleLogin} className="space-y-6">
        {/* Username/Mobile Input */}
        <div className="relative">
          <Input
            label={getLocalizedText('username')}
            type="text"
            name="username"
            value={formData?.username}
            onChange={handleInputChange}
            placeholder={getLocalizedText('usernamePlaceholder')}
            error={errors?.username}
            required
            className="pr-12"
          />
          <button
            type="button"
            onClick={() => handleVoiceInput('username')}
            className="absolute right-3 top-9 p-2 text-muted-foreground hover:text-primary transition-agricultural"
            title={getLocalizedText('voiceInput')}
          >
            <Icon name="Mic" size={18} />
          </button>
        </div>

        {/* Password Input */}
        <div className="relative">
          <Input
            label={getLocalizedText('password')}
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={formData?.password}
            onChange={handleInputChange}
            placeholder={getLocalizedText('passwordPlaceholder')}
            error={errors?.password}
            required
            className="pr-20"
          />
          <div className="absolute right-3 top-9 flex items-center space-x-1">
            <button
              type="button"
              onClick={() => handleVoiceInput('password')}
              className="p-2 text-muted-foreground hover:text-primary transition-agricultural"
              title={getLocalizedText('voiceInput')}
            >
              <Icon name="Mic" size={18} />
            </button>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="p-2 text-muted-foreground hover:text-primary transition-agricultural"
            >
              <Icon name={showPassword ? "EyeOff" : "Eye"} size={18} />
            </button>
          </div>
        </div>

        {/* General Error */}
        {errors?.general && (
          <div className="p-3 bg-error/10 border border-error/20 rounded-agricultural text-error text-sm">
            {errors?.general}
          </div>
        )}

        {/* Login Button */}
        <Button
          type="submit"
          variant="default"
          size="lg"
          loading={isLoading}
          fullWidth
          iconName="LogIn"
          iconPosition="right"
          className="h-12"
        >
          {getLocalizedText('login')}
        </Button>

        {/* Forgot Password Link */}
        <div className="text-center">
          <button
            type="button"
            onClick={handleForgotPassword}
            className="text-sm text-primary hover:text-primary/80 transition-agricultural font-medium"
          >
            {getLocalizedText('forgotPassword')}
          </button>
        </div>

        {/* Register Button */}
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleRegister}
          fullWidth
          iconName="UserPlus"
          iconPosition="left"
          className="h-12"
        >
          {getLocalizedText('register')}
        </Button>
      </form>
    </div>
  );
};

export default LoginForm;